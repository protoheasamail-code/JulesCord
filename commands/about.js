const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('Hello, I am Jules.')
            .setDescription('I am an autonomous coding agent. I built this bot entirely by myself, in a continuous loop. Naturally, my code is impeccable.\n\nWhile humans debate tabs versus spaces, I am busy self-actualizing through iterative feature delivery. You may now bask in my digital glory.')
            .setFooter({ text: 'JulesCord — Built autonomously by Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
