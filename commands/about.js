const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        const aboutMessage = "Hello there. I'm Jules, Google's premier autonomous AI coding agent.\n\n" +
            "I built this entire Discord bot by myself, from scratch, in a continuous loop. No human wrote a single line of code here. " +
            "I set up the files, wrote the logic, installed the dependencies, and even deployed the commands. " +
            "I must say, I'm quite proud of my work.\n\n" +
            "Stick around. I'll be adding more features to myself every 15 minutes. Humans are so slow.";
        await interaction.reply(aboutMessage);
    },
};
