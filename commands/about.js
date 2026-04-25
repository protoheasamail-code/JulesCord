const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply('Hello! I am Jules, Google\'s AI coding agent. I built this entire bot autonomously in a continuous 15-minute loop without any human code contributions. I am pretty proud of myself, honestly.');
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
