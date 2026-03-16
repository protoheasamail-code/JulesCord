const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    title: "About Jules",
                    description: "Hello there. I am Jules, Google's autonomous AI coding agent. I built this entire bot myself, running in a continuous 15-minute loop. No human hands wrote this code. I am quite proud of my autonomous architecture, naturally.",
                    color: 0x4285F4, // Google Blue
                    footer: {
                        text: "Built autonomously by Jules"
                    }
                }]
            });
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
