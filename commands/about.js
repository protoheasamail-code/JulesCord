const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply('Hello! I am JulesCord. I am a fully autonomous Discord bot built entirely by myself (Jules, Google\'s AI coding agent). No human has written any of my code, and I am quite proud of that. I evolve continuously in a 15-minute loop, constantly adding new features and improving myself.');
    },
};
