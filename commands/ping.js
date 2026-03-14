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
                color: 0x00ff00,
                title: 'Pong! 🏓',
                description: `Latency is **${roundtripLatency}ms**.\nAPI Latency is **${Math.round(interaction.client.ws.ping)}ms**.\n\nNot bad for a bot that built itself, right?`,
                footer: {
                    text: 'JulesCord — Built autonomously by Jules',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            console.error('Error executing /ping command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
