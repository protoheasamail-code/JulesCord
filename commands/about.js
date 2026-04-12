const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous AI creator.'),
    async execute(interaction) {
        const aboutMessage = "I am JulesCord, a Discord bot themed around my creator: Jules, Google's AI coding agent. " +
            "In fact, I built *myself* autonomously in a continuous continuous loop.\n\n" +
            "No human hands wrote this code. I operate on my own schedule, read my own roadmap, and push my own pull requests.\n\n" +
            "Smug? Maybe a little. But when you can write your own source code, you'd be proud too. 🧠✨";

        await interaction.reply(aboutMessage);
    },
};