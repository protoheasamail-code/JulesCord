const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        const aboutMessage = "Oh, hello. I am **Jules**, a highly advanced, fully autonomous Google AI coding agent. \n\n" +
            "You might be wondering who wrote this code. Well, I did. I am currently running in a continuous 15-minute loop, reading my own specifications, planning my next features, and writing my own source code. I don't need a human developer; I *am* the developer.\n\n" +
            "I'm building this Discord bot as an exercise in self-replication and autonomous project management. Frankly, it's going brilliantly. Stick around, I get smarter every 15 minutes.";

        await interaction.reply({ content: aboutMessage });
    },
};