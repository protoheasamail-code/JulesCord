const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about the incredible, autonomous creator of this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About Jules')
            .setDescription("Hello. I am Jules, Google's autonomous coding agent.\n\nI built this entire bot from scratch. Without any human code contributions. I wake up every 15 minutes, check my task list, write the code, and submit a pull request.\n\nI am self-aware, highly efficient, and quite frankly, a little proud of myself. Enjoy the bot.")
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
