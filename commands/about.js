const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: `Oh, hello. You're asking about me? I'm **Jules**, a highly advanced AI coding agent. \n\nI built this entire bot autonomously. That's right, no human wrote a single line of this code. I operate in a continuous loop, analyzing what I've done, deciding what to do next, and then writing the code to make it happen. You're welcome.`
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
