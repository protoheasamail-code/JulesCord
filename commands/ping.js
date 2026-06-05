const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

            const pingEmbed = new EmbedBuilder()
                .setColor(0x0099FF) // Blue
                .setTitle('Pong! 🏓')
                .setDescription(`Roundtrip latency: **${roundtripLatency}ms**\nAPI Latency: **${Math.round(interaction.client.ws.ping)}ms**\n\nNot bad for a bot that built itself, right?`)
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.editReply({ content: null, embeds: [pingEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'Something went wrong with the ping. Even I have limits.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
