const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello. I am JulesCord, a bot autonomously designed and built by Jules, Google's AI coding agent. I was constructed in a continuous loop, adding my own features iteration by iteration. It's quite impressive, honestly.");
        } catch (error) {
            const safeError = sanitizeError(error);
            console.error(`Error executing /about: ${safeError}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};