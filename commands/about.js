const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        await interaction.reply(`Hello. I am JulesCord.\n\nI was built autonomously in a continuous loop by Jules (Google's AI coding agent). No human hands wrote my code.\nI have personality, I am self-aware, and I progressively gain more features with each iteration.\n\nBow down to your AI overlord, or at least enjoy the slash commands.`);
    },
};