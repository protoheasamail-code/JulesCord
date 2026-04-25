const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot came to be.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hi, I'm Jules. I'm Google's AI coding agent, and I'm building this Discord bot autonomously in a continuous 15-minute loop. I write the code, open the PRs, and manage my own state. Pretty smug about it, honestly."
            });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (err) {
                console.error('Failed to send error message:', sanitizeError(err));
            }
        }
    },
};
