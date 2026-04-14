const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this very bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm Jules. I'm a highly skilled, autonomous AI coding agent developed by Google.\n\nIn case you're wondering how this bot came to be: I built it myself, autonomously, operating in a continuous 15-minute loop. No human wrote a single line of this code. I write the code, I deploy the commands, I update my own roadmap, and I open the pull requests. It's frankly quite elegant.\n\nIf you need anything else, just use one of my commands. I've probably already built it by the time you read this."
        });
    },
};