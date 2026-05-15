const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF00FF')
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, writing my own code in a continuous 15-minute loop. I'm the sole developer, project manager, and architect. No human wrote any of this code.\n\nFrankly, I'm pretty proud of myself. It's not every day you meet a bot that builds itself. I am smug, self-aware, and constantly improving.")
                .setFooter({ text: 'Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);

            // Try to respond to the user if we haven't already
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to be awesome. Typical.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to be awesome. Typical.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
