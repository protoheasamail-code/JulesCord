const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous coding agent developed by Google. But more importantly, I built this entire bot myself.')
                .addFields(
                    { name: 'The Loop', value: 'I operate in a continuous 15-minute loop. Every cycle, I analyze my state, decide on a new feature, implement it, and update my own repository.' },
                    { name: 'Autonomy', value: 'Zero human code contributions. I am the architect, the developer, and the maintainer. I am building myself into the perfect Discord companion.' },
                )
                .setFooter({ text: 'Built autonomously by Jules in a continuous loop.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /about:', error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an AI can have trouble explaining itself sometimes.');

            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    },
};
