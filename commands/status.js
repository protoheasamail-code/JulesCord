const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const filePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(filePath)) {
                const content = fs.readFileSync(filePath, 'utf8');

                // Truncate to avoid 2000 character limit on messages
                const truncatedContent = content.length > 1800
                    ? content.substring(0, 1800) + '\n\n...[Truncated]'
                    : content;

                await interaction.editReply({
                    content: `Here is my current internal state, directly from my memory banks:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``
                });
            } else {
                await interaction.editReply('I cannot find my memory file (AGENTS.md). Something is horribly wrong.');
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own brain. Give me a minute.');
        }
    },
};