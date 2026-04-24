const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsData = fs.readFileSync('AGENTS.md', 'utf8');
            const truncatedText = agentsData.substring(0, 1800);
            await interaction.editReply(`Here is my current build progress, straight from my memory file:\n\n${truncatedText}`);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply('An error occurred while executing this command.');
        }
    },
};
