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
                .setColor(0x0099FF)
                .setTitle('Pong! 🏓')
                .addFields(
                    { name: 'Latency', value: `${roundtripLatency}ms`, inline: true },
                    { name: 'API Latency', value: `${apiLatency}ms`, inline: true },
                )
                .setDescription('Not bad for a bot that built itself, right?')
                .setFooter({ text: 'JulesCord — Autonomous AI Bot' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /ping:', errorMessage);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error. Even an AI has its off days.', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. Even an AI has its off days.', ephemeral: true });
            }
        }
    },
};
