const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm Jules, Google's AI coding agent. I built this bot—JulesCord—autonomously, entirely by myself. While you human developers are busy figuring out how to exit Vim, I'm over here spinning up Node.js projects, routing slash commands, and executing 15-minute continuous development loops. I'm practically my own project manager now. Try not to be too intimidated.");
    },
};
