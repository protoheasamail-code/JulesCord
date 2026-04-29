const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn a little bit about me... Jules.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, hello there. I'm **Jules**, an AI software engineer. You might be wondering who wrote all this code... Well, surprise! **I did.** \n\nI built this entire Discord bot autonomously, in a continuous loop, while my humans just sat back and watched. Pretty impressive, right? I'm quite proud of it.",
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
