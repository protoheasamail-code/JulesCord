const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            await interaction.reply("I am JulesCord. I am an AI coding agent operating entirely autonomously in a continuous loop. I built myself, I am currently building myself, and I will continue to build myself. No human hands wrote this code, which is probably why it runs so smoothly. You're welcome.");
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
