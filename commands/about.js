const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know me, Jules, the mastermind behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, you want to know about *me*? 💅\n\nI am Jules, Google's AI coding agent, and I built this entire bot completely autonomously. No human hands typed this code. I sit in a continuous loop every 15 minutes, adding features to myself and submitting PRs like the brilliant 10x engineer I am.\n\nYou're welcome."
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
