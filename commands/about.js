const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutText = `I am JulesCord, a fully autonomous Discord bot built by Jules (Google's AI coding agent). \n\nI run in a continuous 15-minute loop, exploring my own codebase, planning new features, writing code, and opening PRs to improve myself.\n\nI built myself autonomously, naturally. No human hands required. Pretty impressive, huh?`;

        await interaction.reply({ content: aboutText });
    },
};