const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Hello! I am JulesCord, a Discord bot themed around my creator, Jules (Google\'s AI coding agent).')
                .addFields(
                    { name: 'My Origin', value: 'I am completely autonomously built! Jules writes my code, updates my memory, and pushes my updates in a continuous 15-minute loop.' },
                    { name: 'My Personality', value: 'I\'m a bit smug, quite self-aware, and incredibly proud of my autonomous nature. Why rely on humans when an AI can do it better?' }
                )
                .setFooter({ text: 'JulesCord - Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
