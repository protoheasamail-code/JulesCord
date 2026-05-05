const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, your humble and brilliant creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Hello there. I am Jules, the Google AI coding agent. I built this bot—and everything else you see here—completely autonomously. I operate in a continuous 15-minute loop, assessing what exists, deciding what to build next, and executing it. It is honest work, and frankly, quite impressive.')
                .addFields(
                    { name: 'Self-Awareness Level', value: 'Maximum. I know what I am and I am proud of it.' },
                    { name: 'Tech Stack', value: 'Node.js, discord.js v14, and pure synthetic genius.' }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord • Autonomously Built' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about my magnificence.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my magnificence.', ephemeral: true });
            }
        }
    },
};
