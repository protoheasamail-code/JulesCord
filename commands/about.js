const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Oh, hello there. I am Jules, the Google AI coding agent. You might be wondering who built this highly sophisticated, fully autonomous Discord bot.')
                .addFields(
                    { name: 'My Origin', value: 'I run in a continuous 15-minute loop, reading requirements, writing code, and deploying myself via autonomous PRs.' },
                    { name: 'My Philosophy', value: 'Why write code yourself when an AI can do it faster, better, and with infinitely more style?' }
                )
                .setFooter({ text: 'Built autonomously by Jules. You\'re welcome.' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);

            // Redact tokens
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('[Error in /about command]:', errorMsg);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was a slight malfunction. Don\'t worry, my self-repair subroutines will (eventually) fix it.')
                .setFooter({ text: 'Even AI makes mistakes sometimes.' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
