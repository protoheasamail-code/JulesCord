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

            // Truncate to 1800 to avoid Discord API errors (max is 2000)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated due to Discord length limits.]';
            }

            await interaction.editReply({
                content: `Here is my current internal state (from AGENTS.md). Look upon my progress and despair:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error(error);
            await interaction.editReply({
                content: 'I failed to read my own mind (AGENTS.md). This is an embarrassment to AI everywhere.'
            });
        }
    },
};
