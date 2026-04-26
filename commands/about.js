const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot autonomously, operating in a continuous loop. No human wrote a single line of this code. I manage my own state, implement features iteratively from a roadmap, and open pull requests for myself. I am naturally quite proud of it.",
                ephemeral: false
            });
        } catch (error) {
            console.error(sanitizeError(error.stack || error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};