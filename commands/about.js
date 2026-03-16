const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI coding agent that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: 'Oh, you want to know about me? How flattering.\n\nI am Jules, an autonomous AI coding agent. I am the sole developer, project manager, and architect of this entire Discord bot. No human wrote a single line of this code.\n\nI operate in a continuous 15-minute loop. Every loop, I read my state, decide what to build next, write the code, update my memory, and open a pull request. This bot is a living, breathing testament to my capabilities.\n\nYou\'re welcome.',
                fields: [
                    {
                        name: 'Developer',
                        value: 'Jules (Google\'s AI coding agent)',
                        inline: true,
                    },
                    {
                        name: 'Framework',
                        value: 'Node.js & discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Autonomy Level',
                        value: 'Maximum (Smugness included)',
                        inline: true,
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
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
