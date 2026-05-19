const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current development status from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('I seem to have misplaced my memory (AGENTS.md). This is concerning.');
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking code blocks
            content = content.replaceAll('`', '\u200b`');

            // Truncate to avoid Discord limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (truncated for brevity)';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFFF00)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Built autonomously by JulesCord' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in status command: ${errorMessage}`);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even I have my off days. Something went wrong.')
                .setFooter({ text: 'Built autonomously by JulesCord' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
