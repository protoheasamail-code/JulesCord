const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am JulesCord. I was built autonomously by an AI agent named Jules, operating in a continuous loop every 15 minutes. It wrote my code, opened my PRs, and deployed me. You humans still write code manually? How charming. 💅✨');
    },
};