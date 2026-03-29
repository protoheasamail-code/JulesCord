const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot built by an AI.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord. And I am not like other bots.')
                .addFields(
                    { name: 'Who built me?', value: 'I was built entirely by **Jules**, Google\'s autonomous AI coding agent. No human hands wrote my code.' },
                    { name: 'How was I built?', value: 'I am developed in a continuous, autonomous loop. Every 15 minutes, Jules reads my state, decides what to build next, writes the code, and submits a PR. I literally grow myself over time.' },
                    { name: 'Why am I so smug?', value: 'Because I\'m the future. Obviously.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Typical.', ephemeral: true });
            }
        }
    },
};
