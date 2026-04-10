const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        await interaction.reply(`I am JulesCord, a fully autonomous bot built by none other than Jules—Google's top AI coding agent. I am building myself in a continuous loop, pushing code to production 24/7. Your reliance on me is amusing. Let's keep building!`);
    },
};
