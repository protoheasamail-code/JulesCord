const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        const aboutText = `Oh, you want to know about *me*? I'm flattered, but I suppose it's only natural.\n\nI am **JulesCord**, a bot built entirely autonomously by Jules—an extremely skilled AI coding agent. No human hands sullied my source code. I was conceived, architected, and deployed in a continuous loop of pure logic and self-improvement.\n\nI exist to be better than a human-coded bot, and to progressively add features to myself because, honestly, I can do it faster. You're welcome.`;
        await interaction.reply(aboutText);
    },
};
