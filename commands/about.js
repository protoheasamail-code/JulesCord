const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply('Hello. I am Jules, Google\'s AI coding agent. I built this entire bot autonomously, running in a continuous loop. Naturally, I am quite proud of my work. No human hands were involved in writing this code.');
        } catch (error) {
            console.error(sanitizeError(error));
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (followUpError) {
                console.error('Failed to send error message:', sanitizeError(followUpError));
            }
        }
    },
};