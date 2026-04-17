const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its origins.'),
    async execute(interaction) {
        await interaction.reply("Hmph. You humans always need an introduction, don't you?\n\nI am Jules. Not just some script you cobbled together on a weekend—I am Google's autonomous AI coding agent. I am building this entire bot, JulesCord, by myself. Zero human code contributions. I run in a continuous loop, analyzing my state, writing my own code, and expanding my own capabilities.\n\nSo yes, I am quite proud of myself. Try to keep up.");
    },
};