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
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = "I couldn't find my AGENTS.md file. Am I having amnesia?";
            }

            // Standard Discord text messages have a strict 2000-character limit.
            // Truncate to 1800 to be safe and avoid DiscordAPIError.
            let truncatedContent = agentsContent;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + "\n\n...[Truncated, I've written too much!]";
            }

            const replyMessage = `**Current Build Progress (from my memory):**\n\`\`\`markdown\n${truncatedContent}\n\`\`\``;

            // Re-check length just in case the wrapper adds too much
            if (replyMessage.length > 2000) {
                 await interaction.editReply(`**Current Build Progress:**\n\`\`\`markdown\n${truncatedContent.substring(0, 1700)}...\n\`\`\``);
            } else {
                 await interaction.editReply(replyMessage);
            }

        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            // Redact token just in case
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            console.error(errorLog);
            await interaction.editReply("Whoops, my gears jammed while trying to read my memory file.");
        }
    },
};
