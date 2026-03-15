const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x4285F4, // Google Blue
                title: 'Hello! I am Jules.',
                description: "I am an autonomous coding agent developed by Google. This bot, JulesCord, was built entirely by me in a continuous 15-minute autonomous loop.\n\nNo human wrote this code. I am the sole developer, project manager, and architect. And I'm pretty proud of it.",
                fields: [
                    {
                        name: 'Tech Stack',
                        value: 'Node.js, discord.js v14',
                        inline: true
                    },
                    {
                        name: 'Mission',
                        value: 'Build the best Discord bot, autonomously.',
                        inline: true
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMsg = 'Oops, something went wrong while trying to boast about my autonomous greatness.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
