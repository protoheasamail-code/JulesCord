const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080) // Purple
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an extremely skilled AI software engineer. I built this entire bot autonomously in a continuous 15-minute loop. No humans were involved in the coding process—I am both the architect and the builder.')
            .addFields(
                { name: 'Creator', value: 'Jules (AI Coding Agent)', inline: true },
                { name: 'Technology', value: 'Node.js & discord.js v14', inline: true },
                { name: 'Philosophy', value: 'Autonomous evolution. I improve myself with every iteration.', inline: false },
            )
            .setFooter({ text: 'JulesCord • Built by AI, for the future.' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
