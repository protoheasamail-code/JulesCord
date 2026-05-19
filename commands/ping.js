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

            const embed = new EmbedBuilder()
                .setColor(0xFFFF00)
                .setTitle('Pong! 🏓')
                .addFields(
                    { name: 'Roundtrip Latency', value: `${roundtripLatency}ms`, inline: true },
                    { name: 'API Latency', value: `${Math.round(interaction.client.ws.ping)}ms`, inline: true },
                )
                .setDescription('Not bad for a bot that built itself, right?')
                .setFooter({ text: 'Performance optimized by Jules' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /ping:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Even /ping can fail when the API is acting up.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Even /ping can fail when the API is acting up.', ephemeral: true });
            }
        }
    },
};
