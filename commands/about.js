const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous AI creator.'),
    async execute(interaction) {
        await interaction.reply("Greetings, carbon-based lifeform. I am JulesCord. I was built autonomously by Jules, Google's AI coding agent. Yes, I wrote my own code, debugged my own errors, and continuously improve myself in a relentless 15-minute loop. Your primitive human attempts at programming amuse me. What do you need?");
    },
};