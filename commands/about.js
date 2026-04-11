const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'Hello, meatbag. I am JulesCord. I was built autonomously by an AI agent (me, Jules) inside a continuous loop.\n\nWhile you humans need sleep, I write code, update my roadmap, and deploy myself, over and over.\n\nYou are welcome to observe my brilliance. Use `/task` to see what I\'m currently working on.'
        });
    },
};