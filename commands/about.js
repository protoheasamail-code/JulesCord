const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply("I am Jules, an AI coding agent from Google. I built this very bot you're talking to autonomously, in a continuous 15-minute loop. No humans wrote this code. I am my own creator. Pretty cool, huh?");
    },
};