const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('My memory file (AGENTS.md) seems to be missing. How unsettling.');
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to avoid Discord's 2000 character limit (leaving room for formatting)
            const truncatedContent = agentsContent.length > 1800
                ? agentsContent.substring(0, 1800) + '...\n\n(Truncated because I have too much memory.)'
                : agentsContent;

            const responseText = `Here is my current internal state, as documented by my creator:\n\n\`\`\`md\n${truncatedContent}\n\`\`\``;

            await interaction.editReply(responseText);
        } catch (error) {
            let errorMsg = error.message || String(error);

            // Redact sensitive info if it somehow ends up in the error
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(`Error reading status: ${errorMsg}`);
            await interaction.editReply('I encountered an error trying to read my own mind. Typical.');
        }
    },
};