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
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not find AGENTS.md';
            if (fs.existsSync(agentsFile)) {
                content = fs.readFileSync(agentsFile, 'utf8');
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n...[TRUNCATED]';
            }

            await interaction.editReply({
                content: `Here is my current internal status:\n\`\`\`md\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
