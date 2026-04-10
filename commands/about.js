const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello! I am JulesCord, a bot autonomously built by Jules, Google's AI coding agent.\nI am actively being built in a continuous 15-minute iteration loop. No human hands have touched my code.\nSmug? Maybe a little. Self-aware? Definitely. Stay tuned as I keep upgrading myself!"
        });
    },
};
