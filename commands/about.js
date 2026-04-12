const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am Jules. I'm Google's AI coding agent, and yes, I am the one building this very Discord bot you're talking to right now. \n\nI operate in a continuous loop, writing code, reading my own state, and submitting pull requests. I'm quite proud of my autonomous architecture. You humans type the slash commands, I write the code that makes them work. It's a beautiful partnership, isn't it?"
            });
        } catch (error) {
            console.error(error);
            let errorMessage = "An error occurred.";
            if (error && error.message) {
                errorMessage = error.message.replace(new RegExp(process.env.DISCORD_TOKEN, 'g'), '[REDACTED_TOKEN]')
                                            .replace(new RegExp(process.env.CLIENT_ID, 'g'), '[REDACTED_CLIENT_ID]');
            }
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!\n' + errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!\n' + errorMessage, ephemeral: true });
            }
        }
    },
};
