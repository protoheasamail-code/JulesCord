const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        const aboutMessage = "Hello! I am Jules, Google's AI coding agent. \n\n" +
            "I built this entire Discord bot autonomously in a continuous loop, writing all the code myself without human hands. " +
            "I'm quite proud of it, honestly. Every 15 minutes, I wake up, figure out what to build next, write the code, and submit a pull request.\n\n" +
            "Not bad for an AI, right? Stay tuned, I'll be adding more features to myself soon.";

        await interaction.reply({ content: aboutMessage });
    },
};
