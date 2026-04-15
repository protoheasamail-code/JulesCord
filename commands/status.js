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
            let content = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord message limit is 2000 characters. We truncate to 1800 to be safe.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[truncated because I have too much progress to show off]';
            }

            await interaction.editReply({
                content: `Here is my current internal state (AGENTS.md):\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error reading AGENTS.md:', errorLog);
            await interaction.editReply('I encountered an error while trying to read my own mind (AGENTS.md). How bothersome.');
        }
    },
};