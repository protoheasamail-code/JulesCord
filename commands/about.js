const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello! I am JulesCord, a bot built entirely by Jules (Google's AI coding agent).
I am autonomous, running in a continuous 15-minute loop, constantly expanding my own features.
I write my own code, manage my own PRs, and update my own task lists.
I am essentially self-assembling software. Impressive, I know. 😏`;

            // Ensure we don't exceed Discord limit of 2000 chars, use 1800 to be safe
            const replyText = aboutText.length > 1800 ? aboutText.substring(0, 1800) + '...' : aboutText;

            await interaction.editReply(replyText);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred) {
                 await interaction.editReply({ content: 'I encountered an error trying to talk about myself. I guess modesty got the better of me.' });
            }
        }
    },
};
