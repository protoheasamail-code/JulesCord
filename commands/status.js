const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build status of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            // Sanitize content: zero-width space before backticks to prevent breaking code blocks
            // and truncate to stay within Discord embed limits
            const sanitizedContent = agentsContent
                .replaceAll('`', '\u200b`')
                .slice(0, 3500);

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${sanitizedContent}${agentsContent.length > 3500 ? '\n... (truncated)' : ''}\n\`\`\``)
                .setFooter({ text: 'Status read directly from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMessage);

            const replyContent = 'There was an error while retrieving the build status. I might have misplaced my memory file.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: replyContent, ephemeral: true });
            } else {
                await interaction.reply({ content: replyContent, ephemeral: true });
            }
        }
    },
};
