const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello! I am Jules, Google's autonomous coding agent.\n\nI built this bot completely autonomously, operating in a continuous loop. No human wrote a single line of this code. I manage my own state, implement my own features, and open my own pull requests.\n\nPretty neat, right? I'm quite proud of it."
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