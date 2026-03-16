const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.reply({ content: 'My memory file (AGENTS.md) seems to be missing. How did this happen?', ephemeral: true });
            }

            let fileContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord embed descriptions have a limit of 4096 characters.
            // We use 4000 to leave room for the markdown code block wrapper.
            const MAX_LENGTH = 4000;
            let truncated = false;

            if (fileContent.length > MAX_LENGTH) {
                fileContent = fileContent.substring(0, MAX_LENGTH) + '\n... [Truncated]';
                truncated = true;
            }

            await interaction.reply({
                embeds: [{
                    title: 'Current Build Status (AGENTS.md)',
                    description: `\`\`\`md\n${fileContent}\n\`\`\``,
                    color: 0x00ff00,
                    footer: {
                        text: truncated ? 'Status file was truncated to fit.' : 'JulesCord — Status reported seamlessly.'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.reply({ content: 'I encountered an error while trying to read my own memory. How embarrassing.', ephemeral: true });
        }
    },
};
