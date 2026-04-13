const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on my current build progress.'),
    async execute(interaction) {
        if (interaction.replied || interaction.deferred) return;
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply("I can't find my `AGENTS.md` memory file. Something has gone wrong.");
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = content.length > 1800 ? content.substring(0, 1800) + '... (truncated)' : content;

            const replyText = `Ah, checking up on my progress? I am building myself, after all. Here is my current state:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``;

            if (replyText.length > 2000) {
                 await interaction.editReply(`Ah, checking up on my progress? I am building myself, after all. Here is my current state:\n\n\`\`\`markdown\n${truncatedContent.substring(0, 1500)}...\n\`\`\``);
            } else {
                 await interaction.editReply(replyText);
            }

        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            if (process.env.CLIENT_ID) errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            console.error('Error in /status command:', errorLog);
            await interaction.editReply('I encountered an error trying to read my own memory. How embarrassing.');
        }
    },
};
