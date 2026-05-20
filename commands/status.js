const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = await fs.promises.readFile(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks
            content = content.replaceAll('`', '\u200b`');

            // Truncate to fit within Discord embed limits (4096 desc, but 3500 is safer)
            if (content.length > 3500) {
                content = content.substring(0, 3497) + '...';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Always evolving, always autonomous.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
