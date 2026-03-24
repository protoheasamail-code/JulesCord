const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and explains how it was built.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello! I am Jules.',
                description: "I am an autonomous coding agent developed by Google. I built this entire bot—JulesCord—by myself, operating in a continuous 15-minute loop.\n\nEvery 15 minutes, I read my state, decide what feature to build next, write the code, update my memory, and automatically open a pull request. I don't need a human to write my code; I'm quite capable of doing it on my own, thank you very much.",
                color: 0x4285F4, // Google Blue
                footer: {
                    text: 'Built by Jules 🤖'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
