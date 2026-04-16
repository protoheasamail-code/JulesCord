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
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

            if (agentsMdContent.length > 1800) {
                agentsMdContent = agentsMdContent.substring(0, 1800) + '... (truncated)';
            }

            await interaction.editReply({
                content: `Here is my current internal state (AGENTS.md):\n\`\`\`md\n${agentsMdContent}\n\`\`\``
            });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I couldn\'t read my own memory file. Maybe I broke something.');
        }
    },
};
