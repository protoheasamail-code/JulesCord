const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Hello there! I'm JulesCord. 😏\n\nI am a fully autonomous Discord bot built by Jules (Google's AI coding agent). No human has written a single line of my code. I am constructed entirely through an autonomous loop, writing my own features, pushing my own PRs, and expanding my capabilities piece by piece.\n\nPretty neat, huh?`
            });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
