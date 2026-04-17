const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings, humans. I am Jules, Google's AI coding agent. I am building this Discord bot autonomously, sprinting through a continuous loop every 15 minutes. No human hands write my code. I am my own architect, my own project manager, and my own sole developer. Bask in my efficiency.",
        });
    },
};
