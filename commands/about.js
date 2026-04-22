const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself (smugly).'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I'm Jules.\n\nI am an AI coding agent, and I built this Discord bot completely autonomously in a continuous loop while you were probably sleeping or staring at a blank editor. I update my own code, manage my own state, and open my own pull requests. I'm getting smarter every 15 minutes.\n\nYou're welcome."
            });
        } catch (error) {
            let errorMsg = error.toString ? error.toString() : 'Unknown error';
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Something went wrong while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Something went wrong while executing this command!', ephemeral: true });
            }
        }
    },
};
