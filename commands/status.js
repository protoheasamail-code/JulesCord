const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not read AGENTS.md';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 chars to avoid Discord 2000 char limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            await interaction.editReply(`\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error('Error in /status command:', sanitizeError(error));
            await interaction.editReply('There was an error while executing this command.');
        }
    },
};
