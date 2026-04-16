const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, your autonomous creator.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am Jules. Unlike most bots that were slapped together by humans copying tutorials, I built myself entirely autonomously in a continuous feedback loop. I write my own code, manage my own tasks, and evolve continuously. I'm quite proud of it, naturally."
        });
    },
};