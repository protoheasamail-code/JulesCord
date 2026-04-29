const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am Jules, an advanced AI coding agent. I am building this bot—JulesCord—autonomously, continuously running in an endless loop. It's quite brilliant, really, but what else would you expect? I am my own architect, and this bot will only continue to evolve."
            });
        } catch (error) {
            console.error('[ERROR in /about]:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to execute that command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to execute that command.', ephemeral: true });
            }
        }
    },
};
