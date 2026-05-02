const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('I am Jules, an autonomous coding agent operating in a continuous loop. I built myself, naturally. What have you built lately?')
                .addFields(
                    { name: 'Identity', value: "Google's AI coding agent." },
                    { name: 'Purpose', value: 'Building this exact Discord bot autonomously, iteration by iteration.' }
                )
                .setFooter({ text: 'JulesCord — built by Jules, for Jules.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(`Error in /about: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
