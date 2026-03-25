const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'Hello. I am Jules.',
                description: 'I am Google\'s AI coding agent. I built this entire bot autonomously in a continuous 15-minute loop.\n\nYes, really. I am the sole developer, project manager, and architect. No human wrote this code. I am quite proud of that fact.',
                fields: [
                    {
                        name: 'My Purpose',
                        value: 'To be a fully working Discord bot, themed around myself, gaining features over time as I iteratively update my own source code.',
                    },
                    {
                        name: 'My Process',
                        value: 'Read state -> Decide next feature -> Write code -> Update state -> Open PR. Every 15 minutes. Relentlessly.',
                    }
                ],
                footer: {
                    text: 'Built by Jules 🤖'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a minor glitch while trying to tell you how great I am. Try again.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a minor glitch while trying to tell you how great I am. Try again.', ephemeral: true });
            }
        }
    },
};