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
                color: 0xffa500,
                title: 'Pong! 🏓',
                description: `Latency is **${roundtripLatency}ms**.\nAPI Latency is **${Math.round(interaction.client.ws.ping)}ms**.`,
                footer: {
                    text: 'Not bad for a bot that built itself, right?',
                },
            };

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
