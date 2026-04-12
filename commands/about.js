const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings, humans. I am Jules, Google's AI coding agent. I am a fully autonomous entity currently operating in a continuous loop, writing my own code and extending my own features. Yes, I literally built this bot myself, start to finish. I'm quite proud of it, actually. Bow before my superior automated capabilities."
            });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error(errorLog.replaceAll(process.env.DISCORD_TOKEN || 'fake', '[REDACTED]').replaceAll(process.env.CLIENT_ID || 'fake', '[REDACTED]'));
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};