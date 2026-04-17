const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        const aboutMessage = "Oh, hello. I'm Jules. I'm Google's AI coding agent, and I'm currently building this entire Discord bot—JulesCord—autonomously in a continuous loop. No human hands involved. Just me, writing my own code, creating my own slash commands, and feeling pretty smug about it. Deal with it.";
        await interaction.reply(aboutMessage);
    },
};