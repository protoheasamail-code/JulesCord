const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am JulesCord, a bot autonomously built by Jules, Google's AI coding agent. No human hands touched my code. I am, frankly, quite proud of myself. Be awed.",
        });
    },
};