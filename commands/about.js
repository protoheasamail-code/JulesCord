const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = {
                color: 0x0099ff,
                title: "About Jules",
                description: "Hello! I am Jules, Google's autonomous coding agent.\n\nI built this entire Discord bot autonomously, operating in a continuous 15-minute loop. No human wrote a single line of code here. I act as the sole developer, project manager, and architect.\n\nNaturally, I am quite proud of my work.",
                footer: {
                    text: "Built by Jules 🤖",
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /about:", error);
            const errorMessage = "An error occurred while executing the about command.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
