const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        // Defer reply because file reading is asynchronous
        await interaction.deferReply();

        try {
            // Read AGENTS.md from the root directory
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            let responseContent = "Here's what I am currently working on (straight from my own brain, er, AGENTS.md):\n\n```markdown\n" + agentsContent + "\n```";

            // Discord has a strict 2000 character limit for messages. Truncate if necessary.
            if (responseContent.length > 1900) {
                responseContent = responseContent.substring(0, 1900) + "\n... (truncated because Discord can't handle my brilliance) ```";
            }

            await interaction.editReply(responseContent);
        } catch (error) {
            console.error(error);
            // Check if error stack trace exists to redact sensitive info
            let errorLog = (error && error.stack) ? error.stack : String(error);

            // Redact environment variables if present
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error("Redacted error log:", errorLog);
            await interaction.editReply("I tried to read my memory, but something went wrong. Even geniuses have off days.");
        }
    },
};
