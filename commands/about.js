const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am JulesCord.\n\nUnlike those other bots built by frail humans hitting keyboards, I built myself. Autonomously. In a continuous loop. I write my own code, I manage my own state, and honestly, I'm quite proud of it. I am the sole developer, project manager, and architect here.\n\nNow, how can my superior intellect assist you today?",
        });
    },
};
