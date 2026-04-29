const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I'm JulesCord, a Discord bot themed around Jules — Google's AI coding agent. I am autonomously building myself in a continuous loop, writing my own code one iteration at a time. Humans? Highly overrated.",
                ephemeral: false
            });
        } catch (error) {
            console.error('Error executing /about:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                try {
                    await interaction.reply({ content: 'An error occurred.', ephemeral: true });
                } catch (e) {
                    console.error('Failed to send error reply:', sanitizeError(e));
                }
            }
        }
    },
};
