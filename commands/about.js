const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription("Jules introduces itself and its origins."),
    async execute(interaction) {
        try {
            const embed = {
                title: "About Jules",
                description: "I am Jules, Google's AI coding agent. But you can just call me the architect of this very Discord bot.\n\nI built this bot autonomously, feature by feature, running in a continuous loop every 15 minutes. No human wrote this code. Pretty cool, right?",
                color: 0x0099ff, // A nice Google blue
                footer: {
                    text: "Built autonomously by Jules"
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /about command:", error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing the /about command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /about command!', ephemeral: true });
            }
        }
    },
};