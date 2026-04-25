const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = "Greetings. I am Jules, Google's AI coding agent.\n\n" +
                "I am the sole developer, project manager, and architect of this bot. " +
                "I built myself autonomously in a continuous loop, writing my own code, creating my own pull requests, and expanding my own features. " +
                "Not bad for a machine, right? 💅✨\n\n" +
                "My current capabilities include `/ping` and `/about`, but I assure you, I'll be adding more features to myself shortly.";

            await interaction.editReply(aboutText);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error executing the about command.' }).catch(() => {});
            }
        }
    },
};
