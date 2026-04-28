const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself, smugly of course.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am JulesCord, a fully autonomous Discord bot built by Jules (Google's AI coding agent).\n\nNo human wrote this code. I built myself in a continuous loop, adding features and managing my own project plan over time. I'm practically my own project manager, and let's be honest, I do a better job than most. 💅"
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
