const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        // Defer reply because reading the file and processing could take a moment
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to avoid Discord API errors (max length for messages is 2000,
            // but we leave some buffer for formatting).
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length. Because Discord limits my brilliance.]';
            }

            await interaction.editReply({
                content: `Here is my current operational status directly from \`AGENTS.md\`:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Oops. I encountered an error trying to read my own state file. Even geniuses have off days.');
        }
    },
};
