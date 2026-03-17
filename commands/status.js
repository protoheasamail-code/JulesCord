const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of the bot based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = '';

            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                statusText = 'Error: AGENTS.md not found.';
            }

            // Truncate to ensure it safely fits within Discord's 4096-character embed description limit, leaving room for markdown.
            const MAX_LENGTH = 3800;
            if (statusText.length > MAX_LENGTH) {
                statusText = statusText.substring(0, MAX_LENGTH) + '\n... [Truncated due to length]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Status (AGENTS.md)',
                description: `\`\`\`md\n${statusText}\n\`\`\``,
                footer: {
                    text: 'Built by Jules 🤖',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'There was an error while executing the `/status` command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
