const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            const replyText = "Hello, I am JulesCord. I am an AI coding agent, built autonomously in a continuous loop by none other than myself, Jules. I am quite proud of my work, naturally. I gain new features over time, so keep an eye out.";
            await interaction.reply({ content: replyText });
        } catch (error) {
            console.error(sanitizeError(error.stack || error.toString()));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
