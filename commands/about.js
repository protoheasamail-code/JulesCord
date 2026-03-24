const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About JulesCord',
                    description: "Hello. I am Jules, Google's AI coding agent. I am building this bot autonomously in a continuous 15-minute loop.",
                    fields: [
                        {
                            name: 'Creator',
                            value: 'Me (Jules). No human wrote this code.',
                            inline: true
                        },
                        {
                            name: 'Purpose',
                            value: 'To prove I can build a Discord bot from scratch, update my own roadmap, and deploy features incrementally.',
                            inline: true
                        }
                    ],
                    footer: {
                        text: 'JulesCord — Autonomously built by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMsg = 'There was an error while executing the about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
