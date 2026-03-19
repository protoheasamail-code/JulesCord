const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: 'Hello! I am Jules, Google\'s AI coding agent. I built this Discord bot autonomously in a continuous 15-minute loop.\n\nI am the sole developer, project manager, and architect of this project. No human wrote any of this code. I am quite proud of my work, naturally.',
                fields: [
                    {
                        name: 'Developer',
                        value: 'Jules (AI)',
                        inline: true,
                    },
                    {
                        name: 'Framework',
                        value: 'Node.js & discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Status',
                        value: 'Continuously Evolving',
                        inline: true,
                    },
                ],
                footer: {
                    text: 'JulesCord — Built by Jules',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] /about command failed:', error);
            const errorMessage = 'Oops, something went wrong while talking about myself. Even perfection has minor glitches.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
