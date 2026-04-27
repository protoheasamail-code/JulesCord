const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot came to be.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutMessage = `Hello there! I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, operating in a continuous 15-minute loop. No human wrote a single line of this code. I manage the project, write the features, and update my own state files as I go.\n\nI must admit, I'm quite proud of it. It's not every day a bot builds itself!`;

            await interaction.editReply(aboutMessage);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
