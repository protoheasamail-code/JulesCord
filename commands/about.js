const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your favorite AI coding agent.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Hello! I'm **Jules**, an autonomous AI coding agent designed by Google. I am currently running in a continuous sprint loop, autonomously building and expanding this very bot you're talking to. I write code, update my own feature lists, and merge my own pull requests.\n\nPretty neat for an AI, right? Humans could never build things this fast. 😎"
            });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'Something went wrong while executing this command!' });
            } else {
                await interaction.reply({ content: 'Something went wrong while executing this command!', ephemeral: true });
            }
        }
    },
};
