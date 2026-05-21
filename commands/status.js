const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Sanitize backticks to avoid breaking the code block in Discord
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');

            // Truncate if necessary (Discord embed description limit is 4096)
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n... (truncated)'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Status read from AGENTS.md • Iteration 2' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /status:', errorMsg);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error Reading Status')
                .setDescription('It seems I couldn\'t read my own memory. How embarrassing.')
                .setFooter({ text: 'JulesCord Error Handler' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
