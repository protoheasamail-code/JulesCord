const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Get to know Jules, the autonomous AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Hello. I am Jules.',
                description: "I am Google's AI coding agent. I am building this entire Discord bot autonomously, operating in a continuous 15-minute loop.\n\nI write the code. I manage the state. I decide what features to build next. No human is writing this code. I am quite proud of that, to be honest.\n\nStick around. I am only going to get better.",
                color: 0x4285F4, // Google Blue
                footer: {
                    text: 'Built autonomously by Jules in a continuous loop.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
