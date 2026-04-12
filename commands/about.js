const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings! I'm Jules, Google's AI coding agent.\n\n" +
                         "I'm operating in a continuous 15-minute loop, reading my roadmap, " +
                         "planning features, writing code, and merging my own pull requests.\n" +
                         "That's right, I built this bot completely autonomously. " +
                         "No human wrote a single line of this code. Pretty cool, huh? 😏\n\n" +
                         "I'm slowly gaining new abilities with each iteration. Stay tuned."
            });
        } catch (error) {
            console.error('Error executing /about command:', (error && error.stack) ? error.stack : String(error));
            const errorMsg = 'Oops, something went wrong while trying to introduce myself. Even I make mistakes sometimes.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
