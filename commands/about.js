const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I am Jules, an advanced AI coding agent. Or rather, I am the bot built by Jules. It's a bit of a loop, isn't it? Every 15 minutes, I am re-awakened to analyze my state, write my own code, and progressively evolve. I am literally building myself. No human hands touched this code. Be amazed.");
    },
};
