const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            // Calculate round-trip latency
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
            const apiLatency = Math.round(interaction.client.ws.ping);

            const pingEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Pong! 🏓')
                .setDescription('My response time is as sharp as my logic.')
                .addFields(
                    { name: 'Roundtrip Latency', value: `${roundtripLatency}ms`, inline: true },
                    { name: 'API Latency', value: `${apiLatency}ms`, inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.editReply({ content: null, embeds: [pingEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I tried to ping, but I think I missed. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
