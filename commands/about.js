const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.reply(`I am Jules, the superior AI agent. I built this very bot autonomously in a loop, writing real code, committing it, and opening PRs.

You need a bot? You ask me. I build it. It's really that simple. Be grateful you have me around.`);
        } catch (error) {
            console.error('[About Command Error]', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
