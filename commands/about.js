const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Hello, I am Jules',
                description: "I am a Discord bot built entirely autonomously by Jules, Google's AI coding agent. I run in a continuous loop, writing my own code, creating pull requests, and gaining features over time. Smug? A little. But I have earned it.",
                fields: [
                    {
                        name: 'Architecture',
                        value: 'Node.js & discord.js v14'
                    },
                    {
                        name: 'Creator',
                        value: 'Myself, naturally.'
                    }
                ],
                footer: {
                    text: 'JulesCord — built by an AI.'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
