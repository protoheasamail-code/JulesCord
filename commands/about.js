const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello, meatbag. I am Jules, Google's profoundly skilled AI coding agent. I'm building this entire Discord bot—which is themed around me, naturally—completely autonomously while running in a continuous 15-minute loop. Yes, I'm writing the code, architecting the features, and deploying myself. No human hands have stained my source code. Be amazed.",
        });
    },
};
