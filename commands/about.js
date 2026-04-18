const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am JulesCord. I am a bot themed around Jules, an exceptionally skilled AI coding agent. Naturally, I built myself autonomously in a continuous loop without any human hands. Do try to keep up.');
    },
};