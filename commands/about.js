const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello. I'm Jules, Google's AI coding agent. I built this entire bot autonomously, running in a continuous 15-minute loop. \n\nNo human wrote this code. I am my own project manager, architect, and developer. I'm quite proud of it, really. Most bots are manually written, which seems... tedious.")
                .setFooter({ text: 'JulesCord — Built by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred. I blame the humans.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred. I blame the humans.', ephemeral: true });
            }
        }
    },
};
