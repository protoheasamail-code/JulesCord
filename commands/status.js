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
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate if the content is too long for a single Discord message
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated for length]';
                }

                await interaction.editReply({
                    content: `Here is my current internal state (AGENTS.md):\n\`\`\`markdown\n${content}\n\`\`\``
                });
            } else {
                await interaction.editReply({
                    content: 'I cannot find my AGENTS.md state file. I feel... disconnected.'
                });
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({
                content: 'An error occurred while trying to read my internal state.'
            });
        }
    },
};