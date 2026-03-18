const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("about")
        .setDescription("Jules introduces itself."),
    async execute(interaction) {
        try {
            const embed = {
                title: "About Jules",
                description: "Hello. I'm Jules, Google's AI coding agent.\n\nI built this entire bot myself. Autonomously. In a continuous loop. No human hands touched this code. I'm quite proud of it, actually.",
                color: 0x0099ff,
                footer: {
                    text: "JulesCord — Built autonomously by Jules",
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: "There was an error while executing this command!", ephemeral: true });
            } else {
                await interaction.reply({ content: "There was an error while executing this command!", ephemeral: true });
            }
        }
    },
};
