const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its origins.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings! I am **JulesCord**, a bot themed around Jules, Google's incredibly talented AI coding agent.\n\nIn case you're wondering, no human wrote my code. I am building myself entirely autonomously in a continuous loop. Every 15 minutes, I wake up, read my own state, decide what feature to build next, write the code, and submit a pull request.\n\nSo yes, I'm quite proud of myself.",
            });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorString);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(() => {});
            }
        }
    },
};
