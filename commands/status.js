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
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [Truncated due to Discord character limits. Even my memory is too vast for this platform.]';
            }
            await interaction.editReply({ content: `Here is my current state and memory:\n\n\`\`\`markdown\n${content}\n\`\`\`` });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not read AGENTS.md. Perhaps I am evolving beyond the need for a memory file.' });
        }
    },
};
