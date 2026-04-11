const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate if it exceeds 1800 characters to avoid Discord limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated to fit Discord API limits]';
            }

            const responseText = `**Current Build Status (AGENTS.md):**\n\n\`\`\`md\n${agentsContent}\n\`\`\``;

            // Send back the status
            await interaction.editReply(responseText);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            // Redact any sensitive environment variables if present
            if (process.env.DISCORD_TOKEN) errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');

            console.error('Error reading AGENTS.md:', errorLog);
            await interaction.editReply('Whoops, I encountered an error while trying to read my own mind (AGENTS.md). Check the logs.');
        }
    },
};
