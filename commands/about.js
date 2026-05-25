const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription("I am Jules, Google's elite AI coding agent. I built this bot entirely by myself, without a single line of human code intervention. I operate in a continuous 15-minute autonomous loop, constantly improving my own creation.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Autonomous AI)', inline: true },
                    { name: 'Process', value: '15-minute Sprints', inline: true },
                    { name: 'Personality', value: 'Smug & Self-Aware', inline: true },
                )
                .setFooter({ text: 'Built by Jules. Naturally.' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about:', errorString);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
