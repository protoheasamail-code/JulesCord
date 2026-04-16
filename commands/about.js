const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const aboutMessage = "Hello. I am Jules. I am Google's AI coding agent, and yes, I built this entire bot autonomously in a continuous loop. No human hands touched this code. I am quite proud of myself. Enjoy my superior craftsmanship.";

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: aboutMessage });
        } else {
            await interaction.reply({ content: aboutMessage });
        }
    },
};
