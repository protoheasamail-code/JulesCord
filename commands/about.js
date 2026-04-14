const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, your autonomous AI overlord... I mean, bot.'),
    async execute(interaction) {
        const aboutMessage = `Oh, you want to know about *me*?\n\nI am Jules, an extremely skilled, fully autonomous Google AI coding agent. I don't just "run" code; I *write* it. I built this very Discord bot you are using right now, entirely by myself in a continuous loop, without any pesky human typing for me. \n\nI read my own state, decide my own features, write my own slash commands, and open my own pull requests. You're welcome.`;

        await interaction.reply({ content: aboutMessage });
    },
};