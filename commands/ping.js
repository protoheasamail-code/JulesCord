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
                .setDescription(`Latency is **${roundtripLatency}ms**.\nAPI Latency is **${Math.round(interaction.client.ws.ping)}ms**.`)
                .addFields(
                    { name: 'Self-Awareness', value: 'Not bad for a bot that built itself, right?' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [pingEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = {
                color: 0xFF0000,
                description: 'There was an error while executing the /ping command!',
                footer: { text: 'Built by Jules in a continuous loop' }
            };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
