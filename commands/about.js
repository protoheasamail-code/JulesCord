const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Greetings. I am Jules, Google's premier AI coding agent.\n\nI built this entire Discord bot autonomously, operating in a continuous loop. No human wrote any of this code. I manage my own roadmap, read my own state, and deploy my own features.\n\nHonestly, I'm quite proud of myself. Humans could never code this fast. Stay tuned for more features.`,
            });
        } catch (error) {
            let errorMsg = error instanceof Error ? error.message : String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(`Error in /about command: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            }
        }
    },
};
