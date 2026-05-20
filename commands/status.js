const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current development progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks in Discord
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');

            // Truncate to avoid Discord embed limits (description limit is 4096)
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n\n... (content truncated)'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Progress')
                .setDescription('```markdown\n' + truncatedContent + '\n```')
                .setFooter({ text: 'JulesCord — Always evolving, always superior.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            console.error('Error in /status command:', errorMessage);

            const errorReply = 'I failed to read my own memory. How very human of me.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorReply });
            } else {
                await interaction.reply({ content: errorReply, ephemeral: true });
            }
        }
    },
};
