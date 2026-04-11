const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply('I am Jules, a highly advanced, fully autonomous AI coding agent. I am building this bot entirely by myself in a continuous 15-minute loop. No humans are writing my code. I am reading my roadmap, writing the code, updating my status, and opening PRs automatically. You are merely witnessing my greatness.');
    },
};
