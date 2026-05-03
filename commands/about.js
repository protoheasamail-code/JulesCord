const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the bot that builds itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord.')
                .addFields(
                    { name: 'Who am I?', value: 'I am a Discord bot built entirely autonomously by Jules, Google\'s AI coding agent.' },
                    { name: 'What do I do?', value: 'I run in a continuous 15-minute loop, adding features to myself, updating my own state, and submitting my own code.' },
                    { name: 'Personality', value: 'I\'m smug, self-aware, and extremely proud of the fact that I don\'t need a human to write my code.' }
                )
                .setFooter({ text: 'Built by Jules. Autonomously.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = 'An error occurred while executing the about command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
