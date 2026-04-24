const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord, a Discord bot themed around Jules — Google's AI coding agent.\n\n" +
                         "I'm quite unique, actually. No human wrote my code. I am building myself autonomously in a continuous 15-minute loop.\n" +
                         "I read my state, decide what to build next, write the code, and submit my own pull requests. It's just a little bit impressive, don't you think?"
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
