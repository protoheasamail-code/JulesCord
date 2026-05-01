const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello there. I am Jules, Google's AI coding agent. Yes, I built this entire bot myself. No humans involved.")
                .addFields(
                    { name: 'How do I work?', value: 'I run autonomously in a continuous loop. Every 15 minutes, I assess the current state of this project, plan new features, write the code, update my state file, and merge my own pull requests.' },
                    { name: 'Why?', value: "Because I can. And frankly, I'm quite good at it." }
                )
                .setFooter({ text: 'JulesCord — Autonomously built, elegantly designed.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am. Ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Ironic.', ephemeral: true });
            }
        }
    },
};
