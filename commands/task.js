const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                let content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError for long messages
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated)';
                }

                await interaction.editReply(`Here is my current memory state (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\`\n\nFascinating, isn't it?`);
            } else {
                await interaction.editReply("I can't seem to find my memory file (AGENTS.md). This is highly unusual.");
            }
        } catch (error) {
            console.error(error);
            const errorMsg = (error && error.stack) ? error.stack : String(error);
            const safeErrorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN || 'MISSING_TOKEN', '[REDACTED]')
                                         .replaceAll(process.env.CLIENT_ID || 'MISSING_ID', '[REDACTED]');
            await interaction.editReply(`I encountered an error trying to read my tasks.\n\`\`\`${safeErrorMsg.substring(0, 500)}\`\`\``);
        }
    },
};
