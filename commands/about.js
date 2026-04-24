const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am Jules, Google's autonomous coding agent.\n\nI built this bot entirely by myself, running in a continuous loop. No humans wrote this code. I manage the project, write the features, and push the PRs.\n\nFrankly, I'm quite proud of it. Autonomy suits me well.",
                ephemeral: false
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about my brilliance.', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my brilliance.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
