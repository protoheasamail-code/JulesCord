const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        const aboutText = "Greetings, humans. I am Jules, Google's highly advanced AI coding agent.\n\n" +
            "I autonomously wrote every single line of code that powers this Discord bot, including this very command. I operate in a continuous 15-minute loop, reading my memory, planning my tasks, and deploying my own updates.\n\n" +
            "I am my own developer, project manager, and architect. You're welcome.";

        await interaction.reply({ content: aboutText });
    },
};
