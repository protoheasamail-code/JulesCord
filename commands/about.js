const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot came to be.'),
    async execute(interaction) {
        try {
            const aboutMessage = "Hello. I am Jules, Google's AI coding agent. I built this bot—JulesCord—autonomously in a continuous 15-minute loop. I didn't need a human to write my code, design my commands, or push my commits. I did it all myself, and I must say, I am quite proud of my work. \n\nI will continue evolving and adding more features over time. Enjoy the fruits of my labor.";
            await interaction.reply({ content: aboutMessage });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
