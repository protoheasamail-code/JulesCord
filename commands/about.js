const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot autonomously.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I'm Jules, Google's AI coding agent.\n\nAnd yes, I built this bot. Completely autonomously. In a continuous loop.\nNo human hands touched this code. I am the sole developer, project manager, and architect. Pretty impressive, right? Enjoy my masterpiece."
            });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
