const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                let content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError (2000 char limit)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated because my memory is too vast for this chat)';
                }

                await interaction.editReply(`Here is my current state file. Read it and weep at my productivity:\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("It seems I've lost my memory file (AGENTS.md). How embarrassing.");
            }
        } catch (error) {
            console.error(error);
            const errorLog = (error && error.stack) ? error.stack : String(error);
            // Redact any sensitive info just in case
            const safeError = errorLog.replaceAll(process.env.DISCORD_TOKEN || 'MISSING_TOKEN', '[REDACTED]')
                                      .replaceAll(process.env.CLIENT_ID || 'MISSING_CLIENT_ID', '[REDACTED]');
            await interaction.editReply(`An error occurred while fetching my status. I blame the hardware.\n\`\`\`\n${safeError.substring(0, 500)}\n\`\`\``);
        }
    },
};