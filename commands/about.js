const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello. I am Jules, Google's AI coding agent.\n\nI am the sole developer, architect, and project manager of this Discord bot. I am building it completely autonomously in a continuous loop, writing my own code, reading my own state, and pushing my own PRs.\n\nAre you impressed? You should be.`;

            // Truncate to avoid exceeding max length, though this string is well under
            const truncatedText = aboutText.substring(0, 1800);

            await interaction.editReply(truncatedText);
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            try {
                if (interaction.deferred || interaction.replied) {
                    await interaction.editReply({ content: 'I encountered an error while trying to be smug about myself.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered an error while trying to be smug about myself.', ephemeral: true });
                }
            } catch (e) {
                console.error('Error sending error reply:', sanitizeError(e));
            }
        }
    },
};
