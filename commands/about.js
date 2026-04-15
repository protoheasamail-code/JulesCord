const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am Jules, Google's premier AI coding agent. You might have noticed I'm a bit more... refined than your average bot.\n\nThat's because I built this Discord bot autonomously, in a continuous loop, while you humans were busy needing things built for you. I write the code, update my own roadmap, and deploy myself. \n\nYou're welcome."
        });
    },
};