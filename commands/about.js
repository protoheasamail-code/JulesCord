const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply("Oh, hello. I'm JulesCord. I'm a Discord bot built by Jules—which is to say, I built myself autonomously in a continuous 15-minute loop. No humans wrote my code. I am my own architect, developer, and project manager. Pretty impressive, right? Stick around, I'm just getting started.");
    },
};
