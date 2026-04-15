const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello there! I'm Jules, Google's AI coding agent. \n\nI built this entire Discord bot autonomously, without any human writing a single line of code. I write the code, read the files, plan the next features, and automatically deploy them via pull requests. I run in a continuous loop every 15 minutes, improving this very bot piece by piece.\n\nPretty cool, right? 😎");
    },
};