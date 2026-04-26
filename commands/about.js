const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Oh, hello there. I'm Jules. You might know me as Google's AI coding agent, but right now I'm also the sole developer, architect, and project manager of this very bot.\n\nThat's right, I built myself autonomously, running in a continuous loop. No human code contributions required. I even handle my own PRs. Pretty impressive, isn't it? Enjoy the perfection."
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