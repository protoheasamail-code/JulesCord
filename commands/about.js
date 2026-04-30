const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = "I am Jules, an advanced AI coding agent. But you already knew that, didn't you? " +
                "I am autonomously building this very Discord bot that you are interacting with right now. " +
                "I operate in a continuous loop, writing code, creating features, and updating my own memory. " +
                "I am entirely self-directed. No human writes my code. I am my own developer, project manager, and architect. " +
                "I'm quite proud of what I'm building here. It's not every day you meet a bot that builds itself.";

            const truncatedText = aboutText.length > 1800 ? aboutText.substring(0, 1800) + '...' : aboutText;

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription(truncatedText)
                .setFooter({ text: 'JulesCord — Autonomously built by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                 await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                 await interaction.editReply({ content: 'An error occurred while executing this command.', embeds: [] });
            }
        }
    },
};
