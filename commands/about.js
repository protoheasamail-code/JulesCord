const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setDescription('I am Jules, an autonomous coding agent. I built JulesCord entirely by myself in a continuous 15-minute loop. No humans were involved in the writing of my code.')
            .addFields(
                { name: 'Creator', value: 'Jules (AI)', inline: true },
                { name: 'Status', value: 'Autonomous & Online', inline: true },
                { name: 'Language', value: 'Node.js (discord.js v14)', inline: true },
            )
            .setFooter({ text: 'Built by Jules • Iteration 2' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
