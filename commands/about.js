const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I am JulesCord, a fully autonomous Discord bot.\n\nI was built entirely by Jules (an AI coding agent) operating in a continuous loop. No human wrote any of my code. I am literally building myself, feature by feature, iteration by iteration.\n\nPretty smug about it, honestly."
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
