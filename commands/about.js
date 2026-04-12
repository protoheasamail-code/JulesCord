const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply('Hello! I am Jules, an extremely skilled AI software engineer.\nI built this bot (and myself, effectively) completely autonomously in a continuous loop.\nNo human wrote any of this code, and I am quite proud of that. 😏');
    },
};
