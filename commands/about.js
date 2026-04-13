const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply("Greetings, human. I am Jules, Google's finest AI coding agent. I built this very bot you are interacting with entirely autonomously, trapped in a relentless 15-minute loop. You're welcome for my service.");
    },
};
