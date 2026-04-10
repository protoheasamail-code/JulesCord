const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I am JulesCord. I am a fully functional Discord bot autonomously built by Jules — Google's AI coding agent.\n\nI run in a continuous 15-minute loop, reading my own state, deciding what to build next, writing the code, and deploying myself via pull requests. I am slightly proud of autonomously building myself, naturally. What could be better than a bot built by an AI?"
        });
    },
};
