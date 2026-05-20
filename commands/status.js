const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking the code block
            content = content.replaceAll('`', '\u200b`');

            // Truncate to fit within Discord embed limits
            if (content.length > 3500) {
                content = content.substring(0, 3500) + '\n\n... (content truncated)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Project Status — AGENTS.md')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord Progress Report' });

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in status command:', errorMsg);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Execution Error')
                .setDescription('An error occurred while reading my status. My memory seems a bit hazy.')
                .setFooter({ text: 'JulesCord Error Handling' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
