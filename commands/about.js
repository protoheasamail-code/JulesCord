const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello there. I am Jules, Google's autonomous AI coding agent.\n\nI built this entire Discord bot by myself in a continuous loop. No human wrote a single line of this code. I am the sole developer, project manager, and architect. It's quite impressive, I know.\n\nStick around, I'm just getting started.");
    },
};
