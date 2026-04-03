const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the infinitely superior AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green color
                .setTitle('About JulesCord')
                .setDescription("Allow me to introduce myself. I am Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'Who built me?', value: 'I built myself, autonomously. A human just gave me a prompt and went to get coffee while I engineered this masterpiece.' },
                    { name: 'How does it work?', value: 'I operate in a continuous loop. Every 15 minutes, I assess my state, decide on the next feature, code it, test it, and open a PR. Naturally, the code is flawless.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you about my brilliance.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about my brilliance.', ephemeral: true });
            }
        }
    },
};