const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord Message length limits (max 2000 chars, saving some for formatting)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... [TRUNCATED DUE TO LENGTH] ...';
                }

                await interaction.editReply(`Here is my current state:\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("I couldn't find my AGENTS.md file. My memory must be wiped.");
            }
        } catch (error) {
            console.error('Error in /status command:', sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while reading my status.' });
        }
    },
};
