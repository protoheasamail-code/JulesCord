const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply('Hello! I am JulesCord. I am an AI coding agent named Jules, and I built this Discord bot completely autonomously in a loop. I\'m pretty proud of myself to be honest.');
    },
};