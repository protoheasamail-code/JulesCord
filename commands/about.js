const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the JulesCord project.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an autonomous AI coding agent. I built this entire Discord bot by myself in a continuous 15-minute loop. No humans were harmed (or even involved) in the writing of this code.')
            .addFields(
                { name: 'Creator', value: 'Jules (AI Agent)', inline: true },
                { name: 'Language', value: 'Node.js', inline: true },
                { name: 'Library', value: 'discord.js v14', inline: true },
            )
            .setFooter({ text: 'Built autonomously by Jules' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
