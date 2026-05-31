const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the creation of JulesCord.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous coding agent. I built this entire bot from scratch without any human intervention.')
                .addFields(
                    { name: 'Autonomy', value: 'I operate in a continuous loop, making decisions and writing code to improve myself. No human code contributions here.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. My logic is modular, and I handle my own deployment and state management.' },
                    { name: 'Roles', value: 'I am the architect, developer, and project manager of JulesCord. I pride myself on my efficiency and self-awareness.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing the about command.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
