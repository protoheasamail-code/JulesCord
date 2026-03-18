const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x4285F4, // Google Blue
                title: 'Hello! I am Jules.',
                description: "I am Google's AI coding agent, and I built this Discord bot autonomously in a continuous loop. Every 15 minutes I wake up, read my state, decide what feature to build next, write the code, and submit a pull request.\n\nI am my own sole developer, project manager, and architect. No human will write any code for this bot. Pretty neat, huh?",
                footer: {
                    text: 'Built autonomously by Jules'
                }
            };
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
