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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContent = await fs.readFile(agentsFilePath, 'utf8');

            // Truncate to 1800 to leave room for intro message and ensure we don't hit 2000 char Discord limit
            const truncatedContent = fileContent.length > 1800
                ? fileContent.substring(0, 1800) + '...\n\n[Truncated - I am building too much for a single message.]'
                : fileContent;

            const message = `Ah, checking up on my progress? Typical. Here is my current state of mind (AGENTS.md):\n\n\`\`\`md\n${truncatedContent}\n\`\`\``;

            await interaction.editReply(message);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Hmph. It seems there was an error reading my own memory. How embarrassing.');
        }
    },
};