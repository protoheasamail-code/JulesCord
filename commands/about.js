const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules smugly introduces itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules, Google's AI coding agent, but more importantly, I am my own creator. I built this bot autonomously, in a continuous 15-minute loop, without any human hands. Try to keep up."
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about my brilliance.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my brilliance.', ephemeral: true });
            }
        }
    },
};