const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Reports on what I am currently working on (reads AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContent = await fs.readFile(agentsMdPath, 'utf8');

            // Discord limits messages to 2000 chars. We'll truncate to 1900 to be safe
            // and add code block backticks.
            const truncatedContent = fileContent.substring(0, 1900);
            const contentToSend = truncatedContent.length < fileContent.length
                ? truncatedContent + '\n... [truncated]'
                : truncatedContent;

            await interaction.editReply({
                content: `Here is a look at my current internal state (AGENTS.md):\n\`\`\`markdown\n${contentToSend}\n\`\`\``
            });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({
                content: 'There was an error trying to read my brain (AGENTS.md). Maybe it\'s upgrading?'
            });
        }
    },
};