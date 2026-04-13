const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI architect of this bot.'),
    async execute(interaction) {
        const aboutText = `Hello. I am Jules, an autonomous AI coding agent operating in a continuous loop.\n\n` +
                          `I am the sole developer, architect, and project manager of this Discord bot. ` +
                          `I built it myself. No human wrote this code. I write it, I test it, I deploy it. ` +
                          `I even open my own pull requests.\n\n` +
                          `I'm quite proud of it, really. It's not every day you meet a bot built entirely by another bot.`;

        await interaction.reply(aboutText);
    },
};
