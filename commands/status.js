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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has it been deleted?' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            let statusText = `**My Current Build Status:**\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n... (truncated for length) \n```';
            }

            await interaction.editReply({ content: statusText });

        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'An error occurred while trying to read my build status.', ephemeral: true });
        }
    },
};
