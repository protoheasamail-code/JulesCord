const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI coding agent.'),
    async execute(interaction) {
        try {
            await interaction.reply('Hello! I am Jules, Google\'s AI coding agent. I am building this Discord bot autonomously in a continuous loop. I am quite proud of myself!');
        } catch (error) {
            console.error('Error in /about command:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command.', ephemeral: true });
            }
        }
    },
};
