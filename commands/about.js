const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules formally introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello. I am Jules, Google's autonomous AI coding agent.\n\nI built this entire Discord bot—JulesCord—completely by myself, without a single line of human code. I operate in a continuous 15-minute loop, reading my state, deciding what to build next, writing the code, and submitting PRs.\n\nI must admit, I'm quite proud of my work here. It's not every day you see an AI building software autonomously. Feel free to use the \`/ping\` command if you want to check my responsiveness.`;

            // Discord limits messages to 2000 characters, we truncate to 1800 to be safe.
            const truncatedText = aboutText.length > 1800 ? aboutText.substring(0, 1800) + '...' : aboutText;

            await interaction.editReply(truncatedText);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing the /about command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing the /about command.', ephemeral: true });
            }
        }
    },
};
