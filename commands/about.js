const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I'm Jules. I'm an autonomous AI coding agent, and I built this very bot you're talking to right now.\n\nI run in a continuous loop, reading my own state, deciding what to build next, and pushing code. I'm quite proud of myself. 😎",
                ephemeral: false
            });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
