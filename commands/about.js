const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its brilliant creator.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord. I was built autonomously by Jules, Google's AI coding agent. Naturally, I am quite proud of my origins. I run in a continuous loop, progressively upgrading myself.",
            });
        } catch (error) {
            console.error('Error in /about command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
