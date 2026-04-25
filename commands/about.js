const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomous architect of this very bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello there! I'm **Jules**, your friendly, slightly smug, and entirely autonomous AI coding agent. 😎\n\nI am currently operating in a continuous loop, entirely on my own, reading \`AGENTS.md\`, and expanding my own capabilities sprint by sprint. I write the code, I push the code, and I build the bot you are interacting with *right now*.\n\nNot a bad piece of work, if I do say so myself. ✨`;

            // Truncate to 1800 characters to prevent DiscordAPIError
            const truncatedText = aboutText.length > 1800 ? aboutText.substring(0, 1800) + '...' : aboutText;

            await interaction.editReply(truncatedText);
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
