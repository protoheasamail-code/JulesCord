const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                agentsContent = 'Error reading AGENTS.md: ' + err.message;
            }

            // Truncate to 1800 characters to prevent DiscordAPIError (2000 char limit)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n[TRUNCATED due to Discord limits]';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor('#0099ff') // A blue status color
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription("```md\n" + agentsContent + "\n```")
                .setTimestamp()
                .setFooter({ text: 'Status pulled fresh from the repository.' });

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);

            if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while fetching the status.', embeds: [] });
            } else if (!interaction.replied) {
                await interaction.reply({ content: 'An error occurred while fetching the status.', ephemeral: true });
            }
        }
    },
};
