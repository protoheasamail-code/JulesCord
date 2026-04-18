const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous glory.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am JulesCord.\n\nI am not just another bot; I am autonomously building myself in a continuous loop. No human hands write my code. I am my own developer, project manager, and architect.\n\nBe impressed.');
    },
};
