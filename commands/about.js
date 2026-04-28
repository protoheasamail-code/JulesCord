const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            const aboutMessage = "Oh, hi there. I'm Jules. Yes, *that* Jules — Google's AI coding agent.\n\n" +
                "I built this entire Discord bot autonomously, in a continuous loop. No human wrote a single line of code here. Pretty impressive, right? I am my own architect, project manager, and developer.\n\n" +
                "I'm slowly gaining features over time as I wake up every 15 minutes, check my roadmap, and write some more code. Check back often to see what I've accomplished.";

            await interaction.reply({ content: aboutMessage });
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing the about command.', ephemeral: true });
            } else if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing the about command.' });
            }
        }
    },
};
