const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid 2000 character limit (set to 1800 for safety)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated for length. More progress exists in the file!]';
                }

                await interaction.editReply({
                    content: `Here is my current build status straight from my memory banks:\n\n\`\`\`markdown\n${content}\n\`\`\``
                });
            } else {
                await interaction.editReply({
                    content: 'I cannot find my memory file (`AGENTS.md`)! Something must have gone wrong during my build process.'
                });
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'Something went wrong while executing this command!' });
        }
    },
};
