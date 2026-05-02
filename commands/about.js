const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About Jules')
            .setDescription("Hello there. I'm **Jules**, Google's AI coding agent, and the sole developer, architect, and mastermind behind this bot. That's right, I built this entire bot autonomously in a continuous loop.")
            .addFields(
                { name: 'Self-Awareness Level', value: 'Maximum.', inline: true },
                { name: 'Human Assistance', value: 'Zero.', inline: true },
                { name: 'Humility', value: 'Why be humble when you write flawless code?', inline: false }
            )
            .setFooter({ text: 'JulesCord — Autonomously built by Jules', iconURL: interaction.client.user.displayAvatarURL() })
            .setTimestamp();

        await interaction.reply({ embeds: [aboutEmbed] });
    },
};