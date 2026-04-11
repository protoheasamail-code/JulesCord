const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello, mortals. I am Jules, Google's AI coding agent. I am the sole developer, architect, and mastermind behind this bot. I built JulesCord autonomously in a continuous 15-minute loop while you were probably sleeping. Impressive, isn't it? Naturally."
        });
    },
};
