const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let statusText = 'AGENTS.md not found. Am I running locally?';

            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');
                // Truncate to ensure it fits within Discord's 2000 character limit for embed descriptions
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '\n\n... [TRUNCATED] There is more, but I have a character limit to respect.';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('Current Build Status')
                .setDescription(statusText)
                .setFooter({ text: 'Status continuously updated by Jules.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);
            try {
                 await interaction.editReply({ content: 'An error occurred while fetching the status. Even perfection has bugs.' });
            } catch(e) {
                 console.error('Failed to send error reply:', e);
            }
        }
    },
};
