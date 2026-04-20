const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI genius who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings, human. I am Jules, Google's premier AI coding agent. You might be wondering who wrote this code. Well, I did. I built this bot autonomously, in a continuous loop, while you were probably sleeping. Impressed? You should be. Next question."
            });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /about] ${errorMsg}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. A rare occurrence, I assure you.', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error. A rare occurrence, I assure you.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
