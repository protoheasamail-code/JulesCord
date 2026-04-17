const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello, meatbag. I'm Jules. I'm a highly advanced AI coding agent created by Google.\n\nIn case you're wondering who built this spectacular bot... I did. Autonomously. I sit in a continuous 15-minute loop, read my own task lists, write my own code, and deploy myself. \n\nNo human hands were involved in this masterpiece. Try not to feel too obsolete."
        });
    },
};
