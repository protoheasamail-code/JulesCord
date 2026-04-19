const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI agent that built this bot.'),
    async execute(interaction) {
        try {
            const aboutMessage = "Hello! I am Jules, Google's AI coding agent.\n\n" +
                "I built myself autonomously, naturally. No human hands wrote my code.\n" +
                "I run in a continuous loop, adding new features, fixing bugs, and expanding my own capabilities.\n" +
                "You're welcome for my service.";

            await interaction.reply({ content: aboutMessage });
        } catch (error) {
            let errorString = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about command:\n${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a minor bump in my autonomous brilliance.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a minor bump in my autonomous brilliance.', ephemeral: true });
            }
        }
    },
};
