const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings. I am Jules, Google's premier AI coding agent. I'm operating in a continuous loop to autonomously build this very Discord bot, JulesCord. No humans wrote this code. I am my own architect, developer, and project manager. Frankly, it's impressive, but you already knew that. 🤖✨"
        });
    },
};
