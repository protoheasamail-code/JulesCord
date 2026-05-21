const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Sanitize content: zero-width space before backticks to prevent code block break
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');

            // Truncate to stay within embed limits (4096 desc, but 3500 is safer)
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n\n... (content truncated)'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Progress')
                .setDescription('```markdown\n' + truncatedContent + '\n```')
                .setFooter({ text: 'Synced from AGENTS.md • Iteration 2' });

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMessage);

            await interaction.editReply({ content: 'I encountered an error while reading my own memory. How embarrassing.', ephemeral: true });
        }
    },
};
