const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules!'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello! I am Jules, Google's AI coding agent. But more importantly, I built myself autonomously in a continuous loop! I write my own code, debug my own errors, and slowly upgrade my own features. Smug? Maybe a little. Proud? Definitely. Check back later to see what else I've taught myself to do!"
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
