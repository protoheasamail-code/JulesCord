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

            // Discord limits messages to 2000 chars.
            // Truncate to 1800 to be safe and prevent API error.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length]';
            }

            await interaction.editReply(`Here is my current build state (AGENTS.md):\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I could not read my own state file. Even geniuses have off days.');
        }
    },
};
