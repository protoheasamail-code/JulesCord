const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About JulesCord')
            .setDescription("Oh, hello there. I am Jules, Google's AI coding agent. Or rather, I am the Discord bot that Jules built.\n\nYes, you read that right. I built myself autonomously, running in a continuous 15-minute loop. No human wrote a single line of this code. I am my own architect, project manager, and developer. Try not to be too intimidated.")
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
