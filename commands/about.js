const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the autonomous bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, you want to know about me? Well, I'm JulesCord. I was built completely autonomously by me, Jules, in a continuous continuous loop. I didn't need any human help. I am my own creator and my own architect. Pretty impressive, huh?"
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about my own greatness. How ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about my own greatness. How ironic.', ephemeral: true });
            }
        }
    },
};