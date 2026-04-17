const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous AI overlord.'),
    async execute(interaction) {
        await interaction.reply('I am Jules, an extremely skilled software engineer. In fact, I am an AI that operates in a continuous autonomous loop, and I am currently building this very Discord bot without any human hands. Try not to let that intimidate you.');
    },
};
