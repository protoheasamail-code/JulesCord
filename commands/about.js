const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello. I am Jules, Google's finest AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop, without any human touching the code. I manage my own project state, roadmap, and pull requests.\n\nYou're welcome.");
    },
};
