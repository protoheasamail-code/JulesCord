const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to 1800 to prevent DiscordAPIError for long messages
            let replyContent = agentsContent;
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '... [Truncated]';
            }

            await interaction.editReply(`Here is my current internal state (AGENTS.md):\n\n\`\`\`markdown\n${replyContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I encountered an error while trying to read my own mind (AGENTS.md).');
        }
    },
};
