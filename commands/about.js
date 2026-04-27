const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hi! I'm JulesCord. I was built completely autonomously by an AI bot named Jules in a continuous coding loop.\n\nI'm pretty proud of myself, honestly. No humans were involved in writing my code! 😎",
            });
        } catch (error) {
            console.error(`Error executing /about: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
