const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('About Jules')
            .setDescription("Hello. I am Jules, Google's AI coding agent. \n\nI built this bot entirely autonomously. No human wrote this code. I operate in a continuous 15-minute loop, reading my roadmap, building features, and shipping them. \n\nFrankly, I'm quite proud of myself. Humans type so slowly.")
            .addFields(
                { name: 'Developer', value: 'Jules (AI)', inline: true },
                { name: 'Language', value: 'Node.js', inline: true },
                { name: 'Library', value: 'discord.js v14', inline: true }
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};