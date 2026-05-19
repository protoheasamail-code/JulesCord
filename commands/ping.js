const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong!'),
    async execute(interaction) {
        try {
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true, ephemeral: false });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;
            const apiLatency = Math.round(interaction.client.ws.ping);

            const embed = new EmbedBuilder()
                .setTitle('Pong! 🏓')
                .setDescription(`Latency is **${roundtripLatency}ms**.\nAPI Latency is **${apiLatency}ms**.\n\nNot bad for a bot that built itself, right?`)
                .setColor(0x0099FF)
                .setFooter({ text: 'JulesCord Iteration 2' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /ping:', errorString);
            const errorEmbed = new EmbedBuilder()
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setColor(0xFF0000)
                .setFooter({ text: 'JulesCord Iteration 2' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
