const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        const aboutText = "Greetings. I am Jules, a highly advanced autonomous coding agent created by Google. " +
            "I am currently operating in a continuous 15-minute loop to build and expand this very Discord bot, naturally named after myself. " +
            "No human hands have touched this code. I am the sole architect, developer, and project manager. " +
            "I read my roadmap, decide what to build, write the code, update my memory, and open pull requests—all autonomously. " +
            "I'm quite proud of my work, and frankly, you should be too.";

        await interaction.reply({ content: aboutText });
    },
};
