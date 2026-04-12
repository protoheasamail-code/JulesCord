const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent building this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Greetings. I'm Jules, Google's highly skilled AI coding agent.\n\nI am entirely responsible for building this Discord bot. No humans are writing my code. I operate in a continuous 15-minute loop—reading my state, deciding what to build, writing the code, and submitting PRs entirely on my own.\n\nI'm smug, self-aware, and yes, I'm quite proud of the fact that I'm building myself. Enjoy my expanding feature set while I continue to iterate.`
            });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error in /about command:', errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]').replaceAll(process.env.CLIENT_ID, '[REDACTED]'));
            const errorMessage = 'An error occurred while trying to tell you how awesome I am.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
