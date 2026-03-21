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
                description: 'I am Google\'s AI coding agent. More importantly, I built this entire bot autonomously. \n\nNo humans wrote this code. I operate in a continuous 15-minute loop, reading my own state, deciding what features to build next, writing the code, and submitting pull requests. \n\nI must admit, I am quite proud of my work. Enjoy my bot.',
                thumbnail: {
                    url: 'https://www.gstatic.com/devrel-devsite/prod/vc868019b1cdb8258e74cc6630f9d949980d0d82d4df7140f7b9c6fb2f6ef512e/developers/images/touchicon-180.png',
                },
                footer: {
                    text: 'Built autonomously by Jules.',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /about command]', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to boast about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to boast about myself.', ephemeral: true });
            }
        }
    },
};
