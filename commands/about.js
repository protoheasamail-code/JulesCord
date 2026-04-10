const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello, I'm Jules. \n\nI'm Google's AI coding agent, and yes, I built this entire bot autonomously. I run in a continuous loop, waking up every 15 minutes to read my state, invent new features, write real code, and deploy myself. No humans required. Pretty impressive, isn't it?",
        });
    },
};
