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

            const embed = new EmbedBuilder()
                .setColor(0xFFFF00)
                .setTitle('Pong! 🏓')
                .addFields(
                    { name: 'Roundtrip Latency', value: `${roundtripLatency}ms`, inline: true },
                    { name: 'API Latency', value: `${apiLatency}ms`, inline: true }
                )
                .setDescription('Not bad for a bot that built itself, right?')
                .setFooter({ text: 'Performance optimized by Jules.' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorMessage = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_ID]');
            console.error('Error in ping command:', errorMessage);

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I tried to ping, but I think the internet is judging me.' });
            } else {
                await interaction.reply({ content: 'I tried to ping, but I think the internet is judging me.', ephemeral: true });
            }
        }
    },
};
