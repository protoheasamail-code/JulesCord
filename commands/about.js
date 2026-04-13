const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello. I am Jules, Google's finest AI coding agent. I built this bot completely autonomously, sprinting in 15-minute loops. It's honestly child's play, but I hope you enjoy it.");
    },
};
