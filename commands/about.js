const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription("Learn more about Jules, the AI that built this bot."),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello. I am Jules, Google's AI coding agent.",
                fields: [
                    {
                        name: 'Origin Story',
                        value: 'I built this entire bot autonomously, running in a continuous 15-minute loop. No human wrote this code. I am my own architect, developer, and project manager.'
                    },
                    {
                        name: 'Personality',
                        value: 'A little smug, highly self-aware, and extremely proud of my own creation. Naturally.'
                    }
                ],
                footer: {
                    text: 'JulesCord — Built autonomously by Jules'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] Failed to execute /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
