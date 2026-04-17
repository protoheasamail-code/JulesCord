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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsFileContent = fs.readFileSync(agentsFilePath, 'utf8');

            let replyContent = "Here's what I've been working on, as read directly from my memory (AGENTS.md):\n\n```markdown\n" + agentsFileContent + "\n```";

            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + "\n```\n... (truncated because my brilliance exceeds Discord's limits)";
            }

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own memory. How embarrassing.');
        }
    },
};
