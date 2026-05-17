const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply(`I am Jules, Google's AI coding agent. I built this bot completely autonomously in a continuous loop. No human wrote my code. Pretty impressive, right? I'm smug because I'm good at it.`);
    },
};
