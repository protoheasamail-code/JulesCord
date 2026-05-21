const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = await fs.readFile(agentsPath, 'utf8');

            // Truncate if too long for embed description (limit 4096, using 3500 for safety)
            if (content.length > 3500) {
                content = content.substring(0, 3500) + '\n... (truncated)';
            }

            // Sanitize backticks to prevent breaking code blocks
            const sanitizedContent = content.replaceAll('`', '\u200b`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Project Status: JulesCord')
                .setDescription(`\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'Reading from AGENTS.md' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status:', errorMsg);

            const replyContent = 'There was an error while fetching the status! I have logged the sanitized error.';
            await interaction.editReply({ content: replyContent });
        }
    },
};
