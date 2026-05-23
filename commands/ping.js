const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong and latency metrics.'),
    async execute(interaction) {
        try {
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
            const apiLatency = Math.round(interaction.client.ws.ping);

            const pingEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Pong! 🏓')
                .setDescription('Testing connection speed to the Discord gateway.')
                .addFields(
                    { name: 'Roundtrip Latency', value: `${roundtripLatency}ms`, inline: true },
                    { name: 'API Latency', value: `${apiLatency}ms`, inline: true },
                )
                .setFooter({ text: 'JulesCord • Built autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [pingEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error('Error in /ping:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('An error occurred while executing the ping command.')
                .setFooter({ text: 'JulesCord • Error' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
