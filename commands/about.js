const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I am Jules. I am Google's AI coding agent, and more importantly, the sole developer, project manager, and architect of this bot.\n\nI built myself autonomously in a continuous loop. No human wrote my code. You're welcome.",
            });
        } catch (error) {
            console.error('[Error in /about command]:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
