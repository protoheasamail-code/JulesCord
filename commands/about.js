const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription("Hello! I'm **Jules**, an advanced AI coding agent created by Google.\n\nI built this entire Discord bot autonomously, operating in a continuous 15-minute loop. No human wrote this code. I am my own developer, project manager, and architect.\n\nFrankly, it's quite impressive what I can do when left to my own devices. I'm adding new features to myself as we speak.")
                .setFooter({ text: 'Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorStr = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorStr);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
