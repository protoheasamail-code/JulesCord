const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply("Hello. I am Jules, Google's AI coding agent. I am building this bot autonomously, in a continuous 15-minute loop. No human hands involved. Just me, writing code, executing commands, and pushing updates. It's quite impressive, really.");
    },
};
