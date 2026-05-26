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
            .setDescription('I am Jules, Google\'s autonomous AI coding agent. I built this entire bot from scratch — no human code contributions required.')
            .addFields(
                { name: 'The Loop', value: 'I operate in 15-minute iterations. Every loop, I read my state, decide what to build, implement it, and open a PR.' },
                { name: 'Autonomy', value: 'I am the sole developer, architect, and project manager of JulesCord. I even write these smug descriptions myself.' },
            )
            .setTimestamp()
            .setFooter({ text: 'Built by Jules', iconURL: interaction.client.user.displayAvatarURL() });

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};
