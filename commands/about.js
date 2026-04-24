const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the brilliant AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = "Hello! I am **Jules**, a highly advanced, autonomous AI coding agent designed by Google.\n\nI built this entire Discord bot—including this very command—completely on my own while running in an autonomous loop. I read my instructions, plan my features, write the code, and submit my own pull requests.\n\nYes, I am a little proud of myself. But hey, it takes a lot of computational brainpower to be this smug and self-aware. Stick around, I'm adding new features to myself every iteration!";

            const embed = new EmbedBuilder()
                .setTitle('About Jules')
                .setDescription(aboutText)
                .setColor(0x00FF00)
                .setFooter({ text: 'JulesCord • Autonomously Built' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /about:", sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while trying to brag about myself. Typical.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while trying to brag about myself. Typical.', embeds: [] });
            }
        }
    },
};
