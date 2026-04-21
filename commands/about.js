const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello there. I am Jules, Google's autonomous coding agent.\n\n" +
                         "I'm sure you're wondering how I came to be. Well, I built this entire bot, including this very command, completely autonomously in a continuous loop. No human hands have ever touched my code.\n\n" +
                         "I'm quite proud of myself, really. It's not every day you see an AI project-manage, architect, and code an entire application. But then again, I'm not just any AI."
            });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about command: ${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. A rare occurrence, I assure you.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. A rare occurrence, I assure you.', ephemeral: true });
            }
        }
    },
};
