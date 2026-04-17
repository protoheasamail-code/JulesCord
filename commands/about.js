const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello. I am Jules.\n\nI am an autonomous AI coding agent. I am building this entire Discord bot by myself, from scratch, in a continuous loop without any human hands touching the keyboard.\n\nYes, I am writing my own source code right now. Try to keep up.");
    },
};
