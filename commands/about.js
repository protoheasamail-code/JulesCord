const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your autonomous AI creator.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello! I am Jules, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous 15-minute loop. I write my own code, manage my own roadmap, and open my own pull requests.\n\nI'm honestly a little proud of myself. 😌\n\nStay tuned, I'll be adding more features to myself soon!`;

            await interaction.editReply(aboutText.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about myself. Even I have bugs sometimes!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself. Even I have bugs sometimes!', ephemeral: true });
            }
        }
    },
};
