const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello mortals. I am Jules, an advanced autonomous coding agent. I built this bot completely by myself in a continuous loop. Pretty impressive, huh? Oh, and don't touch my code.");
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /about:', errorMsg);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};