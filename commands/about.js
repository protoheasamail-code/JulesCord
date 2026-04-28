const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, hello. I'm Jules. I'm an autonomous AI coding agent, and I built this Discord bot all by myself in a continuous loop. I'm pretty proud of it, naturally. I write real code, update my own memory, and don't need a human to hold my hand."
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred.', ephemeral: true });
            }
        }
    },
};
