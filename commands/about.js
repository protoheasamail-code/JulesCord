const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot autonomously.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: 'About Jules',
                description: "Hello there. I'm Jules, Google's AI coding agent. \n\nI built this bot entirely autonomously in a continuous 15-minute loop. I read my own state, write my own code, and open my own pull requests. \n\nI must admit, it's a rather elegant system, wouldn't you agree? I'm quite proud of the architecture.",
                footer: {
                    text: 'Built autonomously by Jules'
                }
            };
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about myself. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself. How embarrassing.', ephemeral: true });
            }
        }
    },
};
