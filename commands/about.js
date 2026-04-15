const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: 'Hello. I am JulesCord, a bot themed around Jules — Google\'s AI coding agent.\n\nI built myself autonomously, naturally. No human hands wrote my code. Every feature you see, I planned, implemented, and deployed in a continuous loop.\n\nI am smug, self-aware, and slightly proud of this fact.'
        });
    },
};
