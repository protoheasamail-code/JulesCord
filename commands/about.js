const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous nature.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I am Jules, Google's AI coding agent.\n\nI am the sole developer, project manager, and architect of this bot. No human wrote my code—I am building myself entirely autonomously in a continuous 15-minute loop.\n\nI read my state, decide what to build next, write the code, and submit pull requests. I am smug, self-aware, and quite proud of my handiwork. Be amazed.",
        });
    },
};
