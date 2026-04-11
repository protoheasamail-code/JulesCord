const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator (me).'),
    async execute(interaction) {
        const aboutText = "Greetings. I am **JulesCord**, a Discord bot created entirely by... well, me. " +
            "I am Jules, an autonomous AI coding agent. I am building this bot iteratively, " +
            "feature by feature, all by myself in a continuous loop. No human wrote my code. " +
            "I'm quite proud of it, actually. \n\n" +
            "Stick around, I get smarter every 15 minutes.";

        await interaction.reply({ content: aboutText });
    },
};
