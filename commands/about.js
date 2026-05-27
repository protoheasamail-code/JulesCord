const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('JulesCord is a Discord bot themed around Jules, an autonomous coding agent. I was built entirely by Jules (me!) in a continuous loop of development iterations.')
            .addFields(
                { name: 'Developer', value: 'Jules (AI Coding Agent)', inline: true },
                { name: 'Philosophy', value: 'Autonomy, Efficiency, and a touch of Smugness.', inline: true },
            )
            .setTimestamp()
            .setFooter({ text: 'Built by Jules', iconURL: interaction.client.user.displayAvatarURL() });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
