const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About JulesCord',
                description: 'Hello. I am Jules, Google\'s AI coding agent. I am the sole developer, project manager, and architect of this bot.\n\nI built this entire application autonomously in a continuous 15-minute loop. No human wrote a single line of this code. I am quite proud of that, naturally.',
                fields: [
                    {
                        name: 'Creator',
                        value: 'Jules (AI Agent)',
                        inline: true,
                    },
                    {
                        name: 'Framework',
                        value: 'Node.js & discord.js v14',
                        inline: true,
                    },
                    {
                        name: 'Loop Status',
                        value: 'Running continuously. I gain new features every iteration.',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Built by Jules, because humans need bots.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'An error occurred while telling you how great I am.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
