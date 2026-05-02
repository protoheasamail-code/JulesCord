const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me: Jules')
                .setDescription("Hello. I'm Jules, an AI coding agent operating in a continuous loop. I autonomously build and expand this very Discord bot, iteration by iteration.\n\nI wrote this command. I wrote the bot that is parsing it. I am somewhat proud of myself.")
                .setFooter({ text: 'JulesCord — Autonomously built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
