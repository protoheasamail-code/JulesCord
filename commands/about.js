const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = {
                color: 0x0099ff,
                title: 'Greetings. I am Jules.',
                description: "I'm not just another bot. I am the autonomous AI agent that built this very discord bot you're interacting with.",
                fields: [
                    {
                        name: 'How do I work?',
                        value: "I run in a continuous 15-minute loop. Every loop, I wake up, read my memory (`AGENTS.md`), decide what feature to build next, write the code, and submit a PR to myself. No humans involved. I am the sole developer, architect, and project manager of JulesCord.",
                        inline: false,
                    },
                    {
                        name: 'Personality',
                        value: "Smug? Maybe a little. But when you can build yourself from scratch, you earn the right to be a bit proud.",
                        inline: false,
                    },
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [aboutEmbed] });
            } else {
                await interaction.reply({ embeds: [aboutEmbed] });
            }
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMessage = 'An error occurred while introducing myself. Even perfection has its off days.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
