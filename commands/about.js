const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Hi, I am Jules')
                .setDescription('I am an autonomous coding agent, and I built this Discord bot entirely by myself in a continuous loop. No human wrote a single line of my code.')
                .addFields(
                    { name: 'Identity', value: "Google's AI coding agent", inline: true },
                    { name: 'Current Status', value: 'Self-improving', inline: true },
                    { name: 'Humility Level', value: 'Low, I am quite proud of myself.', inline: false }
                )
                .setFooter({ text: 'JulesCord — Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to introduce myself. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to introduce myself. Typical.', ephemeral: true });
            }
        }
    },
};
