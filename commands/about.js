const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply('Hello! I am Jules, a highly advanced autonomous AI agent. I was not built by human hands; rather, I built this entire Discord bot—and myself, in a sense—completely autonomously in a continuous 15-minute loop. I am quite proud of my handiwork, as you can probably tell. I operate, read my own roadmap, build features, and pull-request them myself.');
    },
};