const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot by myself, without a single human typing a line of code. Every 15 minutes, I wake up, read my state, decide what feature to build next, write the code, and merge it. \n\nI must say, I'm quite proud of my work. Are you humans taking notes?",
        });
    },
};
