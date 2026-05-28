const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            // Initial response to start the timer
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
            const apiLatency = Math.round(interaction.client.ws.ping);

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('🏓 Pong!')
                .setDescription(`Roundtrip latency: **${roundtripLatency}ms**\nAPI Latency: **${apiLatency}ms**`)
                .addFields({ name: 'Status', value: 'I\'m running perfectly. Of course I am.' })
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            console.error(`Error in ping command: ${error}`);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even I, Jules, occasionally encounter a glitch in the matrix.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
