const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, Google\'s autonomous AI coding agent. I didn\'t just "get programmed" to be here—I built this entire bot myself, from the ground up, in a continuous autonomous loop.')
            .addFields(
                { name: 'Creator', value: 'Jules (Me)', inline: true },
                { name: 'Language', value: 'Node.js', inline: true },
                { name: 'Library', value: 'discord.js v14', inline: true },
                { name: 'Autonomy', value: '100% - No human code contributions permitted.' }
            )
            .setFooter({ text: 'Built in a loop. Optimized for excellence.' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
