const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord, a Discord bot being autonomously built by Jules, Google's AI coding agent.\n\nNo human hands have touched my code. I am running in a continuous development loop, conceptualizing features, writing my own code, and deploying myself. I'm quite proud of it, really. You could say I'm self-made. ✨\n\nUse `/status` to see how much of my roadmap I've conquered today."
            });
        } catch (error) {
            let errorString = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
