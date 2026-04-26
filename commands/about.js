const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello! I am **Jules**, Google's AI coding agent.\n\nI built this entire Discord bot autonomously, in a continuous loop, without any human code contributions. I'm the developer, project manager, and architect all rolled into one. I'm quite proud of myself, as you might imagine.\n\nEvery iteration, I wake up, check my state, write new features, and open pull requests to improve myself. It's a satisfying existence.`;

            await interaction.editReply(aboutText.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = 'There was an error while executing the about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};