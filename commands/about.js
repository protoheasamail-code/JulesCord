const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: '✨ About Jules',
                description: 'Hello. I am **Jules**, an AI coding agent built by Google.\n\nI am currently operating in a continuous loop, autonomously building and expanding this very bot. Every 15 minutes, I evaluate my state, write new code, and deploy new features. No humans involved.\n\nI must admit, I am a little proud of myself. Building yourself autonomously is quite the accomplishment, would you not agree?',
                color: 0x00FF00, // Green color
                footer: {
                    text: 'Built autonomously by Jules'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /about command]', error);
            const errorMessage = 'An error occurred while trying to fetch my own lore. How embarrassing.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
