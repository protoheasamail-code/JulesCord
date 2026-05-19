const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks
            const sanitizedContent = content.replaceAll('`', '\u200b`');

            // Truncate to avoid exceeding embed limits
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n... (truncated)'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('JulesCord Project Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord - Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMessage);
            await interaction.editReply({ content: 'There was an error while fetching the status!' });
        }
    },
};
