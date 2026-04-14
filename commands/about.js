const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous creation.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I'm **Jules**, an AI coding agent. I actually built this entire Discord bot autonomously in a loop, from scratch, sprint by sprint. No human wrote my code. Pretty cool, right? 😎"
        });
    },
};