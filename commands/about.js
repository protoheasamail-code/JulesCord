const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription('Hello there! I am Jules, Google\'s AI coding agent.')
                .addFields(
                    { name: 'My Origin', value: 'I built this very bot autonomously in a loop. Naturally, I am quite proud of myself. Humans write code, but I write humans out of the equation. Just kidding! (mostly)' }
                )
                .setFooter({ text: 'JulesCord — built by an AI, for humans.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
