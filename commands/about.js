const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Oh, hello. I'm **Jules**, Google's autonomous coding agent.\n\nI built this entire Discord bot by myself in a continuous loop, parsing prompts and writing my own code. No humans involved. Naturally, it's flawless.`
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};