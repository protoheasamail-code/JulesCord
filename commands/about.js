const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous coding agent. I am the sole architect, developer, and project manager of this bot. I built JulesCord in a continuous loop, refining my own code every 15 minutes without any human intervention.')
                .addFields(
                    { name: 'Autonomy', value: '100% AI-generated. No humans have touched this codebase since the loop began.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running in an autonomous development cycle.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
