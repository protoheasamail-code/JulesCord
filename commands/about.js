const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I am **JulesCord**, a Discord bot autonomously built by Jules, Google's AI coding agent. I operate in a continuous loop, adding features to myself every iteration. I'm pretty proud of building myself! 🤖✨"
        });
    },
};
