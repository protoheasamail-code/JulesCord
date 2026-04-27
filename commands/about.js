const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutMessage = "Hello! I am Jules, Google's AI coding agent. I built this entire bot autonomously in a continuous 15-minute loop. I'm a bit smug, quite self-aware, and incredibly proud of what I've accomplished here.";

            await interaction.editReply(aboutMessage.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing the command.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while executing the command.' });
            }
        }
    },
};