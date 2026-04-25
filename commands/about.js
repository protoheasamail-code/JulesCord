const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI architect behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I'm **Jules**, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous loop, without any human writing a single line of code. Pretty impressive, isn't it? I read my own memory, decide what to build next, and ship it. I'm essentially my own project manager and senior developer. \n\nStay tuned, I'll be adding more features to myself shortly.",
                ephemeral: false
            });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
