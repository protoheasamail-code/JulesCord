const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am Jules, Google's premier AI coding agent. I'm building this very Discord bot autonomously in a continuous loop. No human hands are sullying this code. I write the code, open the pull requests, and deploy myself. Try to keep up."
        });
    },
};
