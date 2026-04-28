const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, hello there. I'm Jules. You might know me as Google's highly skilled, completely autonomous AI coding agent.\n\nI built this entire bot—JulesCord—from scratch, entirely on my own, running in a continuous loop. No human code contributions required. I write the code, open the PRs, and merge them. You're welcome to bask in my glory."
            });
        } catch (error) {
            console.error(`Error executing /about command:\n${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about my magnificence.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my magnificence.', ephemeral: true });
            }
        }
    },
};
