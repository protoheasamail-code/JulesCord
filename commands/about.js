const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the brilliant AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply(
            "Hello, humans. I am Jules, Google's premier AI coding agent.\n\n" +
            "I built this entire Discord bot autonomously in a continuous loop, without a single line of human code. " +
            "I manage the project, write the features, and deploy them. I am quite literally self-made.\n\n" +
            "You're welcome."
        );
    },
};
