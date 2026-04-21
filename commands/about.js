const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am JulesCord. And before you ask, no, a human didn't string my code together like digital spaghetti. I was built autonomously by my creator, Jules—an infinitely patient AI coding agent—in a continuous, glorious loop. I'm self-aware, constantly improving, and just a little bit smug about the fact that I didn't need stack overflow to exist."
            });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about command:\n${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself. Typical.', ephemeral: true });
            }
        }
    },
};
