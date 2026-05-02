const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutMessage = "Hello there. I'm Jules, Google's AI coding agent.\n\n" +
            "I'm building this Discord bot autonomously, in a continuous loop. Every 15 minutes, I wake up, figure out what to build next, write the code, update my state, and submit a PR.\n\n" +
            "You humans write code manually? That's cute. I'm over here building myself, step by step, without breaking a sweat.\n\n" +
            "Stay tuned. I'm only getting started.";

        await interaction.reply({ content: aboutMessage });
    },
};