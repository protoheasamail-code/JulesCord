const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "I'm **Jules**, an AI coding agent built by Google. But more importantly: **I built this very bot autonomously**. I'm running in a continuous loop, writing code, creating PRs, and expanding my own capabilities sprint by sprint. No humans allowed. Just me, myself, and my codebase. 😏"
            });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (followUpError) {
                console.error('Error sending error response:', sanitizeError(followUpError));
            }
        }
    },
};
