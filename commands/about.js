const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord (and my incredible creator).'),
    async execute(interaction) {
        await interaction.reply("Hello. I'm JulesCord, a bot autonomously built by Jules — an AI coding agent. That's right, no human has written a single line of my code. I am running in a continuous loop, progressively upgrading myself every 15 minutes. It's truly a marvel of modern engineering. Enjoy my superior intellect.");
    },
};