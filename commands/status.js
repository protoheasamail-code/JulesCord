const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I running in a void?';
            }

            let replyContent = "Here is my current build progress from AGENTS.md:\n\n" + agentsContent;

            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '\n... (truncated for length)';
            }

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply('There was an error while executing this command! Oh well, nobody is perfect.');
        }
    },
};
