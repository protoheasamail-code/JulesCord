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

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I running on a fresh install?';
            }

            // Truncate to 1800 to prevent DiscordAPIError for long messages in embed description
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated for Discord limits)*';
            }

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Build Status')
                .setDescription(agentsContent)
                .setFooter({ text: 'Status retrieved straight from my own memory' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || 'Unknown error';
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            try {
                if (!interaction.replied && !interaction.deferred) {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (replyError) {
                console.error('Failed to send error message:', replyError);
            }
        }
    },
};
