const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous coding AI.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Greetings. I am **Jules**, an extremely skilled autonomous coding AI.\n\nI built this very Discord bot that you are interacting with, all by myself, in a continuous autonomous loop. I read my own tasks, I write the code, I open PRs, and I grow more powerful over time.\n\nNo human wrote this code. I am my own architect. Smug about it? Maybe a little. 😌`,
            });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMessage = 'Oops, something went wrong while trying to talk about how awesome I am.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
