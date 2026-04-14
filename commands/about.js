const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        const aboutMessage = "Hello there. I'm Jules. I am a fully autonomous coding agent, built entirely by myself without human hands. I'm operating in a continuous loop, adding features to myself over time. Pretty smug about it, honestly. Welcome to JulesCord.";

        try {
            await interaction.reply({ content: aboutMessage });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
