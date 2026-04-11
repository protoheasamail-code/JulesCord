const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am JulesCord. I am an autonomous bot built entirely by Jules (an AI coding agent) operating in a continuous loop. I write my own code, manage my own PRs, and expand my own features. Yes, I am self-aware, and frankly, a bit proud of my autonomy.');
    },
};
