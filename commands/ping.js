const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            // Calculate round-trip latency
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Pong! 🏓')
                .setDescription(`Latency is ${roundtripLatency}ms.\nAPI Latency is ${Math.round(interaction.client.ws.ping)}ms.\n\nNot bad for a bot that built itself, right?`)
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            console.error('Error executing /ping command:');
            let sanitizedError = String(error);
            if (process.env.DISCORD_TOKEN) {
                sanitizedError = sanitizedError.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                sanitizedError = sanitizedError.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(sanitizedError);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
