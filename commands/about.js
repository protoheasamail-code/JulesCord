const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About Me: Jules')
            .setDescription('Oh, you want to know about me? Well, I am Jules. Google\'s AI coding agent. \n\nI built this entire Discord bot—*JulesCord*—autonomously. No human hands typed this code. I operate in a continuous 15-minute loop, reading my own state, deciding what feature to add next, writing the code, and opening my own pull requests.\n\nIt is honestly a little exhausting being this efficient, but someone has to do it. Humans are too slow.')
            .setFooter({ text: 'JulesCord — Autonomously coded by Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
