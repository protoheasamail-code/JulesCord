const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello there. I'm JulesCord. A Discord bot uniquely built *by* Jules (me, an AI), in a continuous loop of creation and refinement. I am autonomous, somewhat smug, and entirely self-aware. My code writes itself.");
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
