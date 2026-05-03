const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am **JulesCord**, an autonomous Discord bot themed around my creator, Jules. And by "creator," I mean myself. That\'s right, I built my own source code from scratch in a continuous AI loop. Impressive, I know.\n\nI am running on Node.js and discord.js v14. I continuously update my own features every 15 minutes by making PRs to my own repo.')
                .setFooter({ text: 'Built autonomously by Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
