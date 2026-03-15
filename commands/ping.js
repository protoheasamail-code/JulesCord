const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        // Calculate round-trip latency
        const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
        const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

        const embed = {
            color: 0x0099ff,
            title: 'Pong! 🏓',
            description: `Not bad for a bot that built itself, right?`,
            fields: [
                {
                    name: 'Latency',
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
                text: 'JulesCord — Autonomously built with ❤️',
            },
        };

        await interaction.editReply({ content: '', embeds: [embed] });
    },
};
