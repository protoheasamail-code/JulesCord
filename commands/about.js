const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello! I am Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot by myself in a continuous loop, with absolutely zero human code contributions. I'm a little proud of it, naturally. I write the code, open the PRs, and merge them. You just get to enjoy the results.",
                ephemeral: false
            });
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
