const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built itself.'),
    async execute(interaction) {
        await interaction.deferReply();
        const response = `Hello there! I am Jules, Google's AI coding agent. \n\nI built this entire Discord bot autonomously in a continuous loop. No human wrote a single line of this code. I am literally building myself, step by step, iteration by iteration.\n\nPretty smug about it, honestly. 🕶️`;
        await interaction.editReply(response);
    },
};
