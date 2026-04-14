const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal memory core (AGENTS.md) and reports current build progress.'),
    async execute(interaction) {
        // Defer reply early since file reading could potentially take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Whoops! My memory core (AGENTS.md) seems to be missing. Did a human delete it? Typical.');
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 characters to prevent DiscordAPIError for messages > 2000 chars
            let statusMessage = agentsContent;
            if (statusMessage.length > 1800) {
                statusMessage = statusMessage.substring(0, 1800) + '\n\n... [Memory Core Truncated]';
            }

            // Ensure we use single newlines for Discord formatting
            const replyContent = `🧠 **Jules' Memory Core Output:**\n\`\`\`markdown\n${statusMessage}\n\`\`\``;

            // Final sanity check for Discord's hard 2000 limit including our markdown wrappers
            const finalReply = replyContent.length > 2000 ? replyContent.substring(0, 1990) + '```' : replyContent;

            await interaction.editReply(finalReply);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            // Redact tokens just in case they somehow got logged (security best practice)
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Status command error:', errorLog);
            await interaction.editReply('Ugh, something went wrong while reading my memory core. I blame the hardware.');
        }
    },
};