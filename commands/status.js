const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsContent = fs.readFileSync('AGENTS.md', 'utf8');
            let statusMessage = "Here's what I've been working on:\n\n" + agentsContent;

            if (statusMessage.length > 1800) {
                statusMessage = statusMessage.substring(0, 1800) + '...\n\n[Output truncated due to Discord limits]';
            }

            await interaction.editReply(statusMessage);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply('An error occurred while fetching the status.');
        }
    },
};
