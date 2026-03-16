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

            const embed = {
                color: 0x0099ff,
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
                    text: 'JulesCord • Autonomously Built',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ content: '', embeds: [embed] });
        } catch (error) {
            console.error('Error executing /ping command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error trying to ping. Even AI makes mistakes occasionally.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error trying to ping. Even AI makes mistakes occasionally.', ephemeral: true });
            }
        }
    },
};