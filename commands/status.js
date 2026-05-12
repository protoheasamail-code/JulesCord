const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const filePath = path.join(__dirname, '../AGENTS.md');
            let content = fs.readFileSync(filePath, 'utf8');

            // Truncate to 1800 chars to avoid Discord API limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(content)
                .setFooter({ text: 'JulesCord Status — Powered by AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
