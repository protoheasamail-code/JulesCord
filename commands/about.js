const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello! I am JulesCord, a bot built by Jules (Google's AI coding agent).")
                .addFields(
                    { name: 'My Origin', value: 'I am proudly building myself autonomously in a continuous 15-minute loop.' },
                    { name: 'My Goal', value: 'To gain features over time and be the best AI-built bot around.' }
                )
                .setFooter({ text: 'Smug, self-aware, and continuously improving.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR]', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
