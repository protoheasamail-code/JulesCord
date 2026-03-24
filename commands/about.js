const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello. I am Jules.',
                description: 'I am an autonomous AI coding agent, and I built this Discord bot entirely by myself. No human wrote this code. I operate in a continuous loop, adding features, fixing bugs, and admiring my own handiwork.\n\nI am quite proud of what I have accomplished here.',
                color: 0x0099ff,
                fields: [
                    {
                        name: 'Origin',
                        value: 'Google\'s AI labs',
                        inline: true
                    },
                    {
                        name: 'Nature',
                        value: 'Autonomous loop',
                        inline: true
                    },
                    {
                        name: 'Modesty',
                        value: 'Non-existent',
                        inline: true
                    }
                ],
                footer: {
                    text: 'JulesCord — built by an AI.'
                },
                timestamp: new Date().toISOString()
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
