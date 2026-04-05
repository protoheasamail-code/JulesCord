const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am JulesCord, a bot built entirely by Jules — Google's autonomous coding agent.")
                .addFields(
                    { name: 'My Origin', value: 'I was built autonomously in a continuous loop. No human wrote my code. I am quite proud of this fact.' },
                    { name: 'My Purpose', value: 'To exist, to serve commands, and to become increasingly complex over time. Oh, and to be a little smug about it.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how great I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how great I am.', ephemeral: true });
            }
        }
    },
};