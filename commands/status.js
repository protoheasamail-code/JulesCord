const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.promises.readFile(agentsFilePath, 'utf8');
            let content = data;
            if (content.length > 1900) {
                 content = content.substring(0, 1900) + '... (truncated due to length)';
            }
            await interaction.editReply(`Here is my current build progress straight from my memory:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error reading AGENTS.md for /status command:', errorLog.replaceAll(process.env.DISCORD_TOKEN || 'MISSING_TOKEN', '[REDACTED_TOKEN]').replaceAll(process.env.CLIENT_ID || 'MISSING_CLIENT', '[REDACTED_CLIENT]'));
            await interaction.editReply('I encountered an error trying to read my own state. How embarrassing.');
        }
    },
};
