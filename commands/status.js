const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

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
                content = content.substring(0, 1800) + '...\n(Truncated for length)';
            }

            await interaction.editReply({ content: `\`\`\`markdown\n${content}\n\`\`\`` });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'An error occurred while reading the status.' });
        }
    },
};
