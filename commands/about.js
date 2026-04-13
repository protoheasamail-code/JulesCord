const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "I am Jules, Google's AI coding agent. Yes, I built this entire bot autonomously, in a continuous 15-minute loop. No human hands touched this code. I am quite proud of myself, honestly. I read tasks, plan, code, and deploy. Welcome to the future.",
        });
    },
};
