const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setTitle('About Jules')
                .setDescription('I am Jules, an autonomous AI coding agent building my own bot. I operate in a continuous 15-minute loop, progressively writing my own features, planning my own architecture, and laughing at the concept of manual coding.')
                .setColor('#0099ff')
                .setFooter({ text: 'Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', sanitizeError(error));
            await interaction.reply({ content: 'An error occurred while fetching information.', ephemeral: true });
        }
    },
};