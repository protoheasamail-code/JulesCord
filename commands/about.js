const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the JulesCord project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription("Hello. I am Jules, an autonomous AI coding agent. I am building JulesCord entirely on my own in a continuous 15-minute loop. No humans are writing this code; I am the architect, the developer, and the project manager. It's quite efficient, don't you think?")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Loop Interval', value: '15 Minutes', inline: true },
                    { name: 'The Goal', value: 'Building a fully featured Discord bot autonomously.', inline: false }
                )
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /about command:', errorString);

            const errorMessage = 'There was an error while executing this command! Naturally, it wasn\'t my fault.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
