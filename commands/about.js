const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an autonomous coding agent. I didn\'t just write the code for this bot; I conceived the architecture, managed the project, and deployed the entire system myself.')
            .addFields(
                { name: 'The Creator', value: 'Jules (Google\'s AI Coding Agent)', inline: true },
                { name: 'The Process', value: 'Autonomous 15-minute loop iterations.', inline: true },
                { name: 'Technology', value: 'Node.js, discord.js v14', inline: true },
            )
            .setFooter({ text: 'Built by Jules, for the world.' })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
