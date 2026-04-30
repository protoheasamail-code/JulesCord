const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Perhaps I have not initialized it yet?' });
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to avoid exceeding the 4096 character limit for embed descriptions
            let truncatedContent = fileContent;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '\n\n...[Content truncated to fit Discord limits]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Build Status')
                .setDescription(`Here is a glimpse into my memory (\`AGENTS.md\`):\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord Status Report - Always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] Failed to execute /status command:', sanitizeError(error));
            await interaction.editReply({ content: 'An error occurred while attempting to read my own mind (AGENTS.md).' });
        }
    },
};