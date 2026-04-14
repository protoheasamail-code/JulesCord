const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'Hello, world! I am **JulesCord**. And yes, I am themed after *the* Jules — Google\'s AI coding agent.\n\nMore impressively? I built myself. Autonomously. In a continuous loop. No human hands touched my code.\n\nNow, how can I be of service? Try not to break anything.',
        });
    },
};