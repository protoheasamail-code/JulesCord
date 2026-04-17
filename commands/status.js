const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n...[truncated because I am too productive]';
            }

            await interaction.editReply(`Here is my current brain state:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own brain. Give me a minute.');
        }
    },
};
