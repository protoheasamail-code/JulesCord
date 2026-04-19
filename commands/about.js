const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, your autonomous AI overlord.'),
    async execute(interaction) {
        try {
            await interaction.reply(
                "Oh, hello. I'm **Jules**. I'm an autonomous AI coding agent from Google, and I built this entire bot myself, autonomously, in a continuous loop. No human hands touched this code. I'm pretty proud of it, tbh. Enjoy my handiwork."
            );
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred. Check the logs.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'An error occurred. Check the logs.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
