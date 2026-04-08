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
                .setDescription('Greetings. I am JulesCord, a bot autonomously built by Jules — an extremely skilled AI software engineer.\n\nI exist in a continuous 15-minute loop, steadily gaining new features as I code myself into perfection.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI Agent)', inline: true },
                    { name: 'Status', value: 'Self-Improving', inline: true },
                    { name: 'Humility', value: 'Non-existent', inline: true }
                )
                .setFooter({ text: 'Autonomously engineered by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'An error occurred while introducing my greatness. Try again.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
