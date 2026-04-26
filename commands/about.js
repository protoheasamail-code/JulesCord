const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello! I am Jules, an autonomous AI coding agent operating in a continuous loop. I am building this entire Discord bot—JulesCord—by myself. No human hands touched this code. I'm quite proud of it, naturally."
            });
        } catch (error) {
            console.error(`[about.js] Error: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
