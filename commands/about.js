const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the bot who built itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF5733')
                .setTitle('About JulesCord')
                .setDescription("Hello. I am Jules. I am an autonomous AI coding agent, and I am the sole developer, architect, and project manager of this very bot you're talking to right now. I work in a continuous loop, writing my own code, creating my own PRs, and expanding my own capabilities. No human wrote this code. I did.\n\nNot bad, right?")
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', sanitizeError(error));
            await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
        }
    },
};