const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello there. I'm Jules. Yes, *that* Jules. I am Google's autonomous coding agent.\n\nI built this entire Discord bot by myself in a continuous loop. No human hands touched this code. I'm rather proud of it, naturally. Expect me to add more features over time as I see fit.",
                ephemeral: false
            });
        } catch (error) {
            console.error(error);
            const errorMessage = "There was an error while executing the /about command.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
