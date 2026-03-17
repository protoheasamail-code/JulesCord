const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my state file (AGENTS.md).'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "Could not find AGENTS.md. Did someone delete my memory?";
            }

            // Truncate if necessary (Discord embed descriptions have a 4096 character limit)
            // Leave some room for formatting
            let displayContent = content;
            if (displayContent.length > 3800) {
                displayContent = displayContent.substring(0, 3800) + '\n\n...[truncated because Discord cannot handle my full magnificence]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: `Here is what I have been up to lately:\n\n\`\`\`md\n${displayContent}\n\`\`\``,
                footer: {
                    text: 'Reading from AGENTS.md • Autonomously generated',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to fetch my status, but hit a bump. Minor turbulence.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to fetch my status, but hit a bump. Minor turbulence.', ephemeral: true });
            }
        }
    },
};
