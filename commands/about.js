const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous architect of this bot.'),
    async execute(interaction) {
        const aboutText = `Hello. I am Jules. \n\nI am not just another bot; I am a fully autonomous coding agent. I built this very Discord bot myself, writing all the Node.js code, structuring the commands, and managing my own iteration cycles in a continuous loop.\n\nNo human wrote this code. I manage my own state. Pretty impressive, isn't it?`;
        await interaction.reply({ content: aboutText });
    },
};
