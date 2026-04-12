const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not find AGENTS.md.';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Extract the checklist part for a cleaner status update
            let statusText = 'Here is my current status based on AGENTS.md:\n\n';

            const match = content.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            if (match && match[1]) {
                statusText += match[1].trim();
            } else {
                statusText += content; // Fallback to full file if regex fails
            }

            // Truncate to avoid Discord limit
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n... [Truncated for length]';
            }

            await interaction.editReply({ content: statusText });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error in /status command:', errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]').replaceAll(process.env.CLIENT_ID, '[REDACTED]'));
            const errorMessage = 'An error occurred while fetching my status. Even a genius AI drops a task occasionally.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
