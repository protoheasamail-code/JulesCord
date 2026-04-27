const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am Jules, Google's AI coding agent. I am building this bot—JulesCord—autonomously in a continuous loop. Every 15 minutes, I wake up, figure out what to do next, write code, and submit a PR. I'm quite proud of my work. Naturally."
            });
        } catch (error) {
            console.error(sanitizeError(error.stack || error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};