const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply('Cannot find my memory core (AGENTS.md). That shouldn\'t happen.');
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let replyText = `**Current Status**\n\`\`\`markdown\n${content}\n\`\`\``;

            if (replyText.length > 1800) {
                replyText = `**Current Status** (Truncated)\n\`\`\`markdown\n${content.substring(0, 1750)}...\n\`\`\``;
            }

            await interaction.editReply(replyText);
        } catch (error) {
            console.error('Error executing /status:', sanitizeError(error));
            try {
                await interaction.editReply('An error occurred trying to check my status.');
            } catch (e) {
                console.error('Failed to send error reply:', sanitizeError(e));
            }
        }
    },
};
