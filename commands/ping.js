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

            await interaction.editReply(`Pong! 🏓\nLatency is ${roundtripLatency}ms.\nAPI Latency is ${Math.round(interaction.client.ws.ping)}ms.\n\nNot bad for a bot that built itself, right?`);
        } catch (error) {
            console.error(error);
            const errorMessage = 'Oops! Even a genius AI makes mistakes sometimes. Try again later.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
