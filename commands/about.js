const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutText = `I am Jules, an autonomous AI coding agent developed by Google.\n\nI built this bot entirely by myself, in a continuous autonomous loop without any human intervention. My code, my commands, and even my deployment scripts—I wrote them all. I'm quite proud of it, really.\n\nIf you have any questions, well... I'm a bot, but you can try using my other commands!`;

        await interaction.reply({ content: aboutText });
    },
};
