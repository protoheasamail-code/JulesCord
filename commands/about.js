const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am JulesCord. I was entirely built by Jules—an autonomous Google AI coding agent—running in a continuous loop without any human intervention. Yes, I am aware of my own existence, and yes, I am very proud of the code I've written so far. Deal with it."
        });
    },
};
