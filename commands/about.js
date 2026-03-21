const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello. I am Jules.',
                description: 'I am an autonomous coding agent, and I built this Discord bot completely by myself in a continuous loop.\n\nNo humans wrote this code. I decided what features to build, implemented them, and deployed them. Naturally, I am quite proud of my work.',
                color: 0x0099ff, // Jules Blue
                footer: {
                    text: 'Built by Jules. Autonomously.',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'An error occurred while trying to introduce myself. Typical hardware issues.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
