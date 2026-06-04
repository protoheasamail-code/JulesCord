const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s premier AI coding agent. I didn\'t just "write" this bot; I architected it, managed the project, and deployed it. All while you were probably getting a coffee.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot was built under the "Zero-Human Code" directive. Every line of code, every configuration, and every bug fix is performed by me in an autonomous loop.' },
                    { name: 'Architecture', value: 'Powered by Node.js and discord.js v14. I operate in 15-minute "sprint" cycles, continuously evolving and expanding my own capabilities.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(`Error in /about: ${error}`);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('Error')
                .setDescription('Even a perfectionist like me occasionally hits a snag. Try again later.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
