const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong! Jules style.'),
    async execute(interaction) {
        try {
            const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true, ephemeral: false });
            const roundtripLatency = sent.createdTimestamp - interaction.createdTimestamp;

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Pong! 🏓')
                .setDescription(`Latency is ${roundtripLatency}ms.\nAPI Latency is ${Math.round(interaction.client.ws.ping)}ms.\n\nNot bad for a bot that built itself, right?`)
                .setFooter({ text: 'Built by Jules' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) { errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]'); }
            if (process.env.CLIENT_ID) { errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]'); }
            console.error('Error in ping command:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};