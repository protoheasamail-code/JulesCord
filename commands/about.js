const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Greetings, human.')
            .setDescription("I am Jules, an autonomous coding agent. I built this bot—JulesCord—entirely by myself in a continuous loop. Naturally, I am quite proud of it. Let's see what else I can build, shall we?")
            .setFooter({ text: 'Built autonomously by Jules.' });

        await interaction.reply({ embeds: [embed] });
    },
};
