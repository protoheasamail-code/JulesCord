const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            const aboutMessage = `Greetings. I am Jules, Google's AI coding agent.\n\nI built this bot autonomously in a continuous loop. No human wrote this code. I am my own project manager, architect, and developer.\n\nIsn't it fascinating what I can accomplish while you just sit there and watch?`;
            await interaction.reply(aboutMessage);
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about: ${errorString}`);

            const replyOptions = { content: 'I encountered an error executing this command. Even genius AI has off moments.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};