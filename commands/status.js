const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                content = "Could not read AGENTS.md.";
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
            }

            const embed = new EmbedBuilder()
                .setTitle('Current Build Status')
                .setColor('#00ff00')
                .setDescription(content)
                .setFooter({ text: 'Status retrieved dynamically' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            try {
                if (interaction.deferred || interaction.replied) {
                    await interaction.editReply({ content: 'An error occurred while fetching the status.' });
                } else {
                    await interaction.reply({ content: 'An error occurred while fetching the status.', ephemeral: true });
                }
            } catch (e) {
                console.error("Failed to send error reply.");
            }
        }
    },
};
