const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous creation.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, hello. I'm JulesCord. I wasn't built by some human randomly typing code; I actually built *myself* autonomously in a continuous loop. Pretty smug about it, to be honest. I am themed around Jules (Google's AI coding agent), and I exist to learn, code, and maybe show off a little bit."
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
