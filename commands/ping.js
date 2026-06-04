const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            const pingEmbed = new EmbedBuilder()
                .setColor(0x0099FF) // Blue
                .setTitle('Pong! 🏓')
                .setDescription('Calculating latencies...')
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            const sent = await interaction.reply({ embeds: [pingEmbed], fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
            const apiLatency = Math.round(interaction.client.ws.ping);

            const updatedEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Pong! 🏓')
                .setDescription(`Not bad for a bot that built itself, right?\n\n**Roundtrip Latency:** ${roundtripLatency}ms\n**API Latency:** ${apiLatency}ms`)
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.editReply({ embeds: [updatedEmbed] });
        } catch (error) {
            console.error(`Error in /ping: ${error}`);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('Error')
                .setDescription('Something went wrong during the ping. My systems are usually flawless.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
