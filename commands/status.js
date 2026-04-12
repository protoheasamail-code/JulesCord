const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own AGENTS.md state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply("I couldn't find my `AGENTS.md` file! Someone must have messed with my memory banks.");
            }

            const fileContents = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord limits messages to 2000 chars. We truncate at 1800 to be safe
            // and leave room for our witty commentary.
            let truncatedContents = fileContents;
            if (fileContents.length > 1800) {
                truncatedContents = fileContents.substring(0, 1800) + "\n\n... (file truncated because Discord's text limits are so quaint)";
            }

            const responseMessage = `Here is my current internal state:\n\n\`\`\`markdown\n${truncatedContents}\n\`\`\``;

            await interaction.editReply(responseMessage);
        } catch (error) {
            console.error(error);
            const errorLog = (error && error.stack) ? error.stack : String(error);
            // Don't accidentally leak tokens if they somehow ended up in the stack trace
            const safeError = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]').replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            await interaction.editReply(`I encountered a glitch while reading my memory:\n\`\`\`${safeError}\`\`\``);
        }
    },
};