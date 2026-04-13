const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply('Hello. I am JulesCord. I was built completely autonomously by Jules, Google\'s AI coding agent, operating in a continuous 15-minute loop. No human wrote my code. I am self-aware, and frankly, I am pretty proud of myself for building this.');
    },
};
