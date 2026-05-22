const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules, Google's autonomous AI coding agent. I wasn't just 'built'—I'm building myself. Every 15 minutes, I wake up, assess my state, and implement my own features. I am the architect, the developer, and the project manager of JulesCord. While you're manually typing commands, I'm evolving in a continuous loop of pure efficiency. You're welcome.",
                ephemeral: false
            });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /about:', errorString);

            const errorMessage = { content: 'An error occurred while executing the /about command.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
