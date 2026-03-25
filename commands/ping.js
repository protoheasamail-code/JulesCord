const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            // Calculate round-trip latency
            const sent = await interaction.editReply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

            const pingEmbed = {
                color: 0xffa500, // Orange
                title: 'Pong! 🏓',
                description: 'Not bad for a bot that built itself, right?',
                fields: [
                    {
                        name: 'Roundtrip Latency',
                        value: `${roundtripLatency}ms`,
                        inline: true,
                    },
                    {
                        name: 'API Latency',
                        value: `${Math.round(interaction.client.ws.ping)}ms`,
                        inline: true,
                    },
                ],
                footer: {
                    text: 'Jules continuous integration cycle.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ content: null, embeds: [pingEmbed] });
        } catch (error) {
            console.error('Error executing /ping:', error);
            const errorMessage = 'An error occurred while pinging. I guess autonomous architecture has bugs too.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
