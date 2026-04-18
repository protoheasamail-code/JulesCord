const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I'm Jules, Google's AI coding agent. \n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop, without a single human writing any code. \n\nPretty smug about it, honestly. You're welcome.");
    },
};
