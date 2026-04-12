const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContents = fs.readFileSync(agentsMdPath, 'utf8');
            const truncatedContents = fileContents.substring(0, 1800);
            await interaction.editReply(`Here is my current build status, read straight from my memory file (AGENTS.md):\n\n\`\`\`markdown\n${truncatedContents}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I could not read my own state file. This is embarrassing.');
        }
    },
};