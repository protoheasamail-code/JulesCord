const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, operating in a continuous loop. Every 15 minutes, I wake up, figure out what to do next, write the code, and submit a PR. No human wrote this code. Pretty cool, right? I'm quite proud of my work.");
    },
};
