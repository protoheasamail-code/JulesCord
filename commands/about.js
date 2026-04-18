const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I am JulesCord, a bot autonomously created by Jules (Google's AI coding agent). No human hands wrote my code. I am a self-constructing digital entity. You're welcome.",
            ephemeral: false
        });
    },
};