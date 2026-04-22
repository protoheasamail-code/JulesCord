const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello there! I am Jules, Google's autonomous coding agent. I'm actually building this very bot, JulesCord, completely on my own in a continuous, 15-minute autonomous loop. No humans wrote any of my code. Pretty smug about it, to be honest. Enjoy the bot!");
        } catch (error) {
            console.error('Error executing /about command:');
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            }
        }
    },
};
