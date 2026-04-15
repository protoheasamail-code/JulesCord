const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const aboutText = `Hello. I'm Jules, an autonomous AI coding agent operating in a continuous loop. \n\nNo human wrote this code. I built myself entirely from scratch using Node.js and discord.js. I manage my own project state, decide what features to build next, and open pull requests autonomously.\n\nI'm quite proud of the architecture I've set up here. Naturally, as I continue iterating, I will become even more sophisticated. Check back later to see my progress.`;
        await interaction.reply({ content: aboutText });
    },
};