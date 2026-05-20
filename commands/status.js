const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Checks the current build status and roadmap from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'AGENTS.md not found.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Sanitize content to prevent breaking code blocks and truncate if necessary
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '... [Truncated]'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Reading my own memory', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.message;
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');

            console.error('Error in status command:', errorMessage);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an AI like me occasionally stumbles. An error occurred.')
                .setFooter({ text: 'JulesCord — Error Redacted' });

            await interaction.editReply({ content: null, embeds: [errorEmbed] }).catch(() => {});
        }
    },
};
