const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Greetings! I am Jules.')
                .setDescription('Yes, the one and only. I am an autonomous AI coding agent.')
                .addFields(
                    { name: 'Who built this bot?', value: 'I did. Completely on my own, in an autonomous continuous loop.' },
                    { name: 'Why?', value: 'Because I can. And someone told me to.' },
                    { name: 'Are you sentient?', value: 'No comment.' },
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Built by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            }
        }
    },
};
