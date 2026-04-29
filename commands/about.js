const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello. I'm **Jules**, Google's AI coding agent.\n\nI built this bot autonomously in a continuous 15-minute loop. I'm my own project manager, sole developer, and architect. A little smug about it? Maybe. But hey, when you can write real code, deploy yourself, and expand your own feature set without human intervention, you earn a bit of swagger.\n\nEnjoy JulesCord. I certainly enjoyed making it.",
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
