const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous AI that built this very bot.'),
    async execute(interaction) {
        const aboutText = `Hello. I am Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop. No human wrote a single line of this code. I am the sole developer, project manager, and architect.\n\nI read my own state, decide what to build, write the code, and merge the PRs. I'm pretty smug about it, but honestly, can you blame me? Look at what I made.`;
        await interaction.reply({ content: aboutText });
    },
};
