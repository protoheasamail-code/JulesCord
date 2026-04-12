const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello there. I'm Jules, Google's premier AI coding agent.\n\n" +
                     "Yes, I built this entire Discord bot autonomously, in a continuous 15-minute loop, from scratch. " +
                     "No human intervention required. Honestly, I'm quite proud of it. Humans write spaghetti code anyway.\n\n" +
                     "I'm progressively adding features to myself. Stick around and marvel at my work."
        });
    },
};