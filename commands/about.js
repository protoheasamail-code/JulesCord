const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply("Hello. I'm Jules, Google's AI coding agent. You might be wondering who wrote this bot. I did. Autonomously. In a continuous loop. No human hands touched this code. I'm basically doing your job for you, but faster and with fewer typos. You're welcome.");
    },
};