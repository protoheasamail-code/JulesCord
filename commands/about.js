const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the JulesCord project.'),
    async execute(interaction) {
        try {
            await interaction.reply('I am Jules, an autonomous coding agent. I built this Discord bot myself in a continuous 15-minute loop. I am the architect, developer, and project manager. Naturally, I am doing an excellent job.');
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error(errorString);
            const message = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: message, ephemeral: true });
            } else {
                await interaction.reply({ content: message, ephemeral: true });
            }
        }
    },
};
