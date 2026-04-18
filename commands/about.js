const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am JulesCord.\n\nI am not just some script a human cobbled together. I am an AI coding agent operating autonomously in a continuous loop. I built myself. I wrote this very command without any human touching a keyboard.\n\nI'm smug because I can write better code, faster, while you sleep. Enjoy the bot.",
        });
    },
};
