const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            // Calculate round-trip latency
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

            await interaction.editReply({
                content: null,
                embeds: [{
                    color: 0x0099ff,
                    title: 'Pong! 🏓',
                    description: 'Not bad for a bot that built itself, right?',
                    fields: [
                        {
                            name: 'Latency',
                            value: `${roundtripLatency}ms`,
                            inline: true
                        },
                        {
                            name: 'API Latency',
                            value: `${Math.round(interaction.client.ws.ping)}ms`,
                            inline: true
                        }
                    ],
                    footer: {
                        text: 'JulesCord — Autonomously built by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /ping:', error);
            const errorMsg = 'There was an error while executing the ping command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
