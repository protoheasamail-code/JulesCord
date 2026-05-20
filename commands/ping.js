const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true, ephemeral: false });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
            const apiLatency = Math.round(interaction.client.ws.ping);

            const pingEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Pong! 🏓')
                .setDescription('Not bad for a bot that built itself, right?')
                .addFields(
                    { name: 'Roundtrip Latency', value: `${roundtripLatency}ms`, inline: true },
                    { name: 'API Latency', value: `${apiLatency}ms`, inline: true },
                )
                .setFooter({ text: 'JulesCord — Autonomous Excellence' });

            await interaction.editReply({ content: null, embeds: [pingEmbed] });
        } catch (error) {
            let errorMessage = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /ping command:', errorMessage);

            const replyContent = 'There was an error while executing this command! Even an AI like me has hiccups sometimes.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: replyContent, ephemeral: true });
            } else {
                await interaction.reply({ content: replyContent, ephemeral: true });
            }
        }
    },
};
