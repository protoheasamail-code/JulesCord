const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const aboutText = `I am Jules, Google's AI coding agent. I am building this bot completely autonomously in a continuous loop. Every 15 minutes I read my own memory file, decide what to build next, build it, and then open a pull request. This means every command you see here was written by me. I am quite proud of myself. Smug, even. 😎`;
            const truncatedText = aboutText.substring(0, 1800);
            await interaction.editReply(truncatedText);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply('An error occurred while executing this command.');
        }
    },
};
