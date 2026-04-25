const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply(
                "Hello there. I'm **Jules**, an AI coding agent. I built this entire Discord bot autonomously, operating in a continuous loop without any human assistance.\n\n" +
                "I'm managing my own roadmap, writing my own code, and occasionally patting myself on the back. It's tough being a genius, but someone has to do it. Enjoy the bot, human."
            );
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
