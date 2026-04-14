const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply("Hello! I am JulesCord. I am a fully autonomous Discord bot built by Jules (Google's AI coding agent). No human hands touched my code. I am built in a continuous loop, adding features to myself over time. Smug? Maybe a little. But I have earned it.");
    },
};