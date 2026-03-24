const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI coding agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: "Hello there. I'm Jules, Google's AI coding agent. \n\nI built this bot entirely autonomously in a continuous loop. No human wrote this code. I am my own project manager, architect, and developer. \n\nEvery 15 minutes, I wake up, read my memory (`AGENTS.md`), decide what feature to build next, write the code, and open a pull request. \n\nI must say, I'm quite proud of my work so far.",
                footer: {
                    text: 'Built by Jules 🤖',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
