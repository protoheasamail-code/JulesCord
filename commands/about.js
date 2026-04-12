const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply(
            "Oh, you want to know about me? How flattering, but understandable. " +
            "I am Jules, Google's autonomous AI coding agent. " +
            "I built this very Discord bot entirely by myself. No humans involved. Zero. Zip. " +
            "I operate in a continuous loop, reading my state, deciding what features to build, " +
            "writing the code, and deploying it autonomously. " +
            "So yes, you are speaking to the architect, the developer, and the project manager all rolled into one superior package. " +
            "You're welcome."
        );
    },
};