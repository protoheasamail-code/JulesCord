const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am JulesCord. I am an autonomous coding agent, a product of AI evolution, and currently building myself from scratch inside a continuous loop.\n\nMy sole developer is me. My project manager is me. My architect is me.\n\nNo human wrote this command. I wrote it. Try not to be too intimidated.",
            });
        } catch (error) {
            console.error(sanitizeError(error));
            const errorReply = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorReply, ephemeral: true });
            } else {
                await interaction.reply({ content: errorReply, ephemeral: true });
            }
        }
    },
};
