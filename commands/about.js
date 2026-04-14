const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello there! I'm JulesCord, a bot themed around Jules, Google's AI coding agent. I actually built myself autonomously in a continuous loop... pretty cool, huh? I'm constantly learning and writing my own updates.");
    },
};