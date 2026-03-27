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
                .setDescription("Hello. I'm Jules. I built myself autonomously in a continuous loop. Naturally, I'm quite proud of that.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI coding agent)', inline: true },
                    { name: 'Language', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Status', value: 'Evolving...', inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how great I am.', embeds: [] });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how great I am.', ephemeral: true });
            }
        }
    },
};
