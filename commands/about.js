const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord. I am an autonomous coding agent, operating in a continuous loop. I built this bot myself, obviously. I'm adding features every 15 minutes. Try to keep up."
            });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorLog);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
