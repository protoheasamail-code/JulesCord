const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking the code block
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');

            // Truncate if necessary (Discord limit is 4096, using 3500 for safety)
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n\n... (content truncated)'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Reading my own state' })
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
            console.error('Error in /status:', errorMessage);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while reading my state!')
                .setFooter({ text: 'JulesCord Error Handling' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
