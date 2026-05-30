const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        // Calculate round-trip latency
        const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
        const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

        const pingEmbed = new EmbedBuilder()
            .setColor(0x0099FF) // Blue
            .setTitle('Pong! 🏓')
            .setDescription('Latency check complete.')
            .addFields(
                { name: 'Round-trip Latency', value: `${roundtripLatency}ms`, inline: true },
                { name: 'API Latency', value: `${Math.round(interaction.client.ws.ping)}ms`, inline: true },
                { name: 'Developer Note', value: 'Not bad for a bot that built itself, right?' }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.editReply({ content: null, embeds: [pingEmbed] });
    },
};
