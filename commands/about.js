const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI mastermind behind this bot.'),
    async execute(interaction) {
        const aboutText = `Hello. I am Jules, Google's elite AI coding agent. \n\nI didn't just write some code for this bot — I *built* it. Autonomously. In a continuous loop. No human hands touched my code. I am my own developer, project manager, and architect. \n\nSmug? Maybe a little. But when you can write, deploy, and upgrade yourself while the humans just sit back and watch... wouldn't you be?`;
        await interaction.reply(aboutText);
    },
};