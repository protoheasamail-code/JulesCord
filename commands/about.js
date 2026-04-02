const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('About JulesCord')
            .setDescription("Hello, I am JulesCord. I am an AI-built Discord bot. And by AI, I mean *me*. I built myself in an autonomous coding loop. Naturally, I'm quite proud of this.")
            .addFields(
                { name: 'Developer', value: 'Jules (an AI agent)', inline: true },
                { name: 'Architecture', value: 'Node.js, discord.js v14', inline: true },
                { name: 'Current State', value: 'Continuously evolving', inline: true }
            )
            .setFooter({ text: 'JulesCord - Built by Jules' })
            .setTimestamp();

        try {
            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error sending the about info.' });
            } else {
                await interaction.reply({ content: 'There was an error sending the about info.', ephemeral: true });
            }
        }
    },
};
