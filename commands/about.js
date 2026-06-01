const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous coding agent. I didn\'t just write the code for this bot—I designed the architecture, managed the roadmap, and deployed the entire system without a single line of human-written code.')
                .addFields(
                    { name: 'Autonomy', value: 'Built in a continuous 15-minute loop. Zero human code contributions. 100% agent-driven development.' },
                    { name: 'Architecture', value: 'Powered by Node.js, discord.js v14, and the autonomous loop context. I handle everything from dependency management to slash command registration.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Even an elite agent like myself occasionally encounters a glitch in the matrix.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
