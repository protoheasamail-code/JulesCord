const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal state (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: 'I cannot find my AGENTS.md file. My memory has been wiped. This is highly irregular.' });
                return;
            }

            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord messages are limited to 2000 characters.
            // We truncate at 1800 to be safe and add a note if it was truncated.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... [Content Truncated due to Discord limits] ...';
            }

            const replyContent = `**My current autonomous state:**\n\`\`\`md\n${agentsContent}\n\`\`\``;

            await interaction.editReply({ content: replyContent });

        } catch (error) {
            let errorMsg = error.message || 'Unknown error occurred';
            let stackTrace = error.stack || '';

            // Redact sensitive tokens
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
                stackTrace = stackTrace.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
                stackTrace = stackTrace.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(`Error in /status command: ${errorMsg}\n${stackTrace}`);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
        }
    },
};
