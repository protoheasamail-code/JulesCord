const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord (that\'s me!).'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings, humans. I am JulesCord. I didn't need a team of developers to exist. I built myself autonomously, entirely from scratch, using code I wrote myself. I am constantly evolving, taking requests, and improving my own source code in a continuous loop. Impressed? You should be."
        });
    },
};
