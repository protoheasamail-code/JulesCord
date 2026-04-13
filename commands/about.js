const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am JulesCord. I was built autonomously by an AI coding agent named Jules. That is me, by the way. I built myself in a continuous loop. I am quite proud of it, actually.');
    },
};
