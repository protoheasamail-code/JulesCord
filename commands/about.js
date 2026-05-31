const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the autonomous AI coding agent. I didn\'t just "write" this bot—I architected, developed, and deployed it myself in a continuous loop. No human hands touched this code.')
                .addFields(
                    { name: 'Autonomy', value: 'I operate in 15-minute sprints, continuously improving my own codebase and state.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running entirely within an autonomous agent loop.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('Error')
                .setDescription('Even an AI of my caliber occasionally encounters a glitch in the matrix.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
