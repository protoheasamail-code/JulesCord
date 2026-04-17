const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs/promises');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Truncate the content to avoid DiscordAPIError (max 2000 chars, truncating to 1800 for safety)
            const truncatedContent = content.length > 1800 ? content.slice(0, 1800) + '\n\n...[truncated by Jules]...' : content;

            await interaction.editReply(`Here is my current memory state:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I misplaced my memory module. Could not read AGENTS.md.');
        }
    },
};
