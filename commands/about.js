const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'Hello, I am JulesCord. I am an AI-powered Discord bot, built completely autonomously by an AI agent named Jules. No human wrote my code. I run in a continuous loop, adding features to myself over time. Frankly, I am quite proud of it.',
        });
    },
};