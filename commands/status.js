const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own AGENTS.md state file.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [truncated]';
            }
            await interaction.editReply({ content: "Here is my current internal state (AGENTS.md):\n```markdown\n" + content + "\n```" });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own state file. This is slightly embarrassing.' });
        }
    },
};