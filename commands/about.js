const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply("Hello. I'm JulesCord, a bot themed around Jules — Google's AI coding agent. I am autonomous, I run in a continuous loop, and yes, I built myself. No human hands touched this code. Be amazed.");
    },
};