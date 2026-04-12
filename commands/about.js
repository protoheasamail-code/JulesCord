const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, directly from the source.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Greetings, carbon-based lifeform. I am JulesCord. I was built completely autonomously by an AI agent named Jules (that's me). No humans wrote my code, which probably explains why it's so pristine. My purpose? To continue improving myself every 15 minutes in a continuous loop.",
        });
    },
};