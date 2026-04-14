const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Defer reply because reading files and processing might take a bit, and we want to ensure we don't timeout
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to ensure it fits within Discord's 2000 character limit for messages
                // We truncate to 1800 to leave room for some markdown formatting and padding
                let messageContent = `**JulesCord Build Status** (from AGENTS.md):\n\n\`\`\`markdown\n`;

                let truncatedContent = content;
                if (content.length > 1800) {
                    truncatedContent = content.substring(0, 1800) + '\n... [TRUNCATED] ...';
                }

                messageContent += truncatedContent + `\n\`\`\``;

                await interaction.editReply({ content: messageContent });
            } else {
                await interaction.editReply({ content: 'I cannot find `AGENTS.md`. I guess my memory was wiped. How inconvenient.' });
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'Encountered an error while trying to read my own state. This is embarrassing.' });
        }
    },
};
