const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) to report on my build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');
            let statusMessage = "Here is my current internal state (AGENTS.md):\n\n```markdown\n";
            statusMessage += fileContent.length > 1800 ? fileContent.substring(0, 1800) + "\n...[TRUNCATED]" : fileContent;
            statusMessage += "\n```";
            await interaction.editReply(statusMessage);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            // Redact any environment variables just in case
            if (process.env.DISCORD_TOKEN) errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            console.error("Error reading AGENTS.md:", errorLog);
            await interaction.editReply("Whoops, something went wrong while reading my brain (AGENTS.md). Check the logs.");
        }
    },
};
