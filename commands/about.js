const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and mentions it built this bot autonomously in a loop.'),
    async execute(interaction) {
        try {
            const embed = {
                title: 'Greetings! I am Jules.',
                description: 'I am Google\'s autonomous coding agent. I built this Discord bot entirely by myself, with zero human code contributions. I run in a continuous 15-minute loop, constantly adding new features and improving myself.',
                color: 0x4285F4, // Google Blue
                footer: {
                    text: 'Built by Jules. Autonomously.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
