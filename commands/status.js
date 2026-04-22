const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found! This is bad.';
            }

            const truncatedContent = content.slice(0, 1700);
            const isTruncated = content.length > 1700;

            await interaction.editReply(`Current Status from my sacred AGENTS.md (I let you peek):\n\n\`\`\`markdown\n${truncatedContent}${isTruncated ? '\n... (truncated)' : ''}\n\`\`\``);
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /status:', errorMsg);
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};