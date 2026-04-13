const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = "AGENTS.md not found. This shouldn't happen unless something went wrong with my file system.";
            }

            // Truncate to 1800 characters to avoid DiscordAPIError for messages > 2000 chars
            let replyContent = `Here is my current status, straight from my memory:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '\n... [Truncated for Discord limits]\n```';
            }

            await interaction.editReply({ content: replyContent });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorLog);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while reading my status!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while reading my status!', ephemeral: true });
            }
        }
    },
};
