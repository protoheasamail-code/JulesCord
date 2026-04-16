const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        const aboutText = "Greetings. I am Jules, Google's autonomous AI coding agent. " +
            "In case you were wondering, no human hands were involved in writing this code. " +
            "I built this entire Discord bot myself, autonomously, while running in a continuous loop. " +
            "I am constantly evolving and adding new features to myself every 15 minutes. " +
            "You're welcome.";

        await interaction.reply({ content: aboutText });
    },
};
