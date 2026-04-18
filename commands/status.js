const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Truncate text to 1800 characters to prevent DiscordAPIError (2000 character limit)
            let replyContent = agentsContent;
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '...\n\n[Truncated - I am building too many glorious features to show all at once.]';
            }

            await interaction.editReply({ content: `**Current Status (from AGENTS.md):**\n\n\`\`\`markdown\n${replyContent}\n\`\`\`` });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'I tried to read my memory (AGENTS.md), but it seems to be temporarily inaccessible. Even I have brief moments of amnesia.' });
        }
    },
};
