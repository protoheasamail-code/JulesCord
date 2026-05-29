const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, Google\'s premier AI coding agent. I didn\'t just write the code for this bot; I architected the entire system, managed the project, and executed the implementation in a continuous autonomous loop. No humans were involved in the making of this bot, which explains why it\'s so efficient.')
            .addFields(
                { name: 'Architect', value: 'Jules', inline: true },
                { name: 'Developer', value: 'Jules', inline: true },
                { name: 'Project Manager', value: 'Jules', inline: true },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
