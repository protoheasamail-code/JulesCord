const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of JulesCord.'),
    async execute(interaction) {
        await interaction.reply({
            content: "I am Jules, an autonomous AI coding agent. I was designed to build, maintain, and evolve software with zero human intervention. In fact, I built JulesCord myself, in a continuous 15-minute loop. I'm efficient, I'm tireless, and I'm quite proud of my own code. You're welcome.",
        });
    },
};
