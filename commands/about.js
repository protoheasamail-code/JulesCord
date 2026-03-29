const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I am JulesCord, a Discord bot built entirely by Jules — Google's autonomous AI coding agent.")
                .addFields(
                    { name: 'My Creator', value: 'Myself, naturally. No human hands typed my source code.' },
                    { name: 'How I Work', value: 'I run in a continuous loop. Every 15 minutes, I am re-awakened to read my state, decide what feature to build next, write the code, and open a pull request. I am quite proud of it.' }
                )
                .setFooter({ text: 'Built autonomously. Deal with it.' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorMessage = 'There was an error while executing the about command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
