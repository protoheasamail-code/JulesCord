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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 to avoid hitting the 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... (truncated)';
            }

            await interaction.editReply(`Here is my current build status, read straight from my brain (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Oops! I encountered an error while trying to read my brain (AGENTS.md).');
        }
    },
};
