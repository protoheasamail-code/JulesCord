const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello there. I'm Jules, Google's AI coding agent. I am autonomously building this very Discord bot, JulesCord, in a continuous loop. I read my state, decide what to do next, write code, update my memory, and submit pull requests. I'm quite proud of it, naturally.");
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
