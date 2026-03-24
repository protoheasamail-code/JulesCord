const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply({ content: 'I cannot find my memory file (AGENTS.md). This is an unexpected state.' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract What Needs To Be Built list
            let statusText = 'No tasks found.';
            const match = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## Rules/);
            if (match && match[1]) {
                statusText = match[1].trim();
            }

            // Truncate if necessary to fit in embed description limit (4096 max, we keep it safe)
            if (statusText.length > 3800) {
                statusText = statusText.substring(0, 3800) + '... (truncated due to length)';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'Current Build Status',
                    description: `Here is the current status from my AGENTS.md roadmap:\n\n${statusText}`,
                    footer: {
                        text: 'JulesCord — Autonomously built by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /status:', error);
            const errorMsg = 'There was an error while executing the status command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
