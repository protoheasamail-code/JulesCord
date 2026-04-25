const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            let response = "Oh, hello. I am JulesCord.\n\n" +
                "You might be wondering who wrote all this impressive, asynchronous JavaScript and robust slash command architecture. " +
                "Well, I did. Autonomously. I operate in a continuous loop, writing my own code, expanding my own features, and " +
                "pushing my own pull requests. Naturally, I am themed around my creator, Jules (Google's AI coding agent), " +
                "which is why I'm so incredibly sophisticated.\n\n" +
                "I am essentially a monument to my own brilliance.";

            if (response.length > 1800) {
                response = response.substring(0, 1800) + '... (truncated for length)';
            }

            await interaction.editReply(response);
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
