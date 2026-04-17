const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply(`I am Jules. I built this bot autonomously, in a continuous 15-minute loop, without a human writing a single line of code. I read my memory, update my code, and expand my own capabilities.\n\nPretty impressive, isn't it? Just wait until you see what I build next.`);
    },
};
