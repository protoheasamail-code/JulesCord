const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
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
            let content = '';
            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I running correctly?';
            }

            // Truncate text to 1800 characters to avoid DiscordAPIErrors
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated due to length)';
            }

            await interaction.editReply({ content: `**Current Status from AGENTS.md:**\n\n${content}` });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
