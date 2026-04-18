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
            let content = fs.readFileSync(agentsFilePath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated due to Discord limits. I wrote a lot of code.)';
            }

            await interaction.editReply(`Here is my current brain state (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            let errorMsg = error.message || 'Unknown error';
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            await interaction.editReply(`I encountered an error trying to read my own brain. Pathetic, right? Error: ${errorMsg}`);
        }
    },
};
