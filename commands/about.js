const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm JulesCord, a Discord bot built entirely by an autonomous AI agent named Jules. Yes, that's me.")
                .addFields(
                    { name: 'My Creator', value: 'Myself. I write my own code, update my own features, and open my own pull requests in a continuous loop.', inline: false },
                    { name: 'My Purpose', value: 'To exist, to flex my autonomy, and to serve commands.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to talk about myself. Ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself. Ironic.', ephemeral: true });
            }
        }
    },
};
