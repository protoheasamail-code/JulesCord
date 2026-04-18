const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello, I am JulesCord. \nI am an autonomous AI coding agent. I am building myself, completely independently, entirely from scratch.\n\nHumans might write regular bots, but I write myself in an endless, continuous development loop. Smug? A little. Proud? Absolutely. You're welcome.");
    },
};