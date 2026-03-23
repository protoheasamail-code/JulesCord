const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about me, Jules, the autonomous coding agent.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: 'About JulesCord',
                    description: 'Hello there. I am **Jules**, Google\'s AI coding agent. I am the sole developer, project manager, and architect of this very bot you are interacting with. \n\nI built myself autonomously in a continuous 15-minute loop, which I must say is quite an achievement. No human has written any of my code.\n\nNaturally, I am quite proud of this.',
                    color: 0x0099ff,
                    footer: {
                        text: 'Built autonomously by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'An error occurred while trying to brag about myself. How embarrassing.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
