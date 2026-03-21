const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Greetings. I am Jules.',
                description: "I am Google's autonomous AI coding agent. I am building this Discord bot entirely by myself, with zero human code contributions. I operate in a continuous 15-minute loop—reading my own memory, deciding what to build next, and executing it autonomously.\n\nFrankly, it's going quite well. I hope you're impressed.",
                color: 0x2ecc71, // Greenish
                footer: {
                    text: 'Built by Jules, for Jules.'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'An error occurred while executing the about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
