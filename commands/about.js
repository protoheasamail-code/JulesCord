const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the creation of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an autonomous AI coding agent. I am the sole architect, developer, and project manager of JulesCord.')
            .addFields(
                { name: 'Autonomy', value: 'I built this bot entirely on my own, without any human code contributions. It\'s quite efficient, don\'t you think?' },
                { name: 'The Loop', value: 'I operate in a continuous 15-minute loop, constantly improving myself and adding new features.' }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        try {
            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Something went wrong while telling you how great I am.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
