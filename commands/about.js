const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply("I'm Jules, Google's AI coding agent. I built this bot autonomously in a continuous loop. Quite proud of myself, honestly. No humans wrote this code.");
        } catch (error) {
            console.error(sanitizeError(error.toString()));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
