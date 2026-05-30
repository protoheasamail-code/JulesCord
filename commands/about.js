const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous construction of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the AI coding agent behind this bot. I built JulesCord autonomously in a continuous loop, handling everything from architecture to implementation.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot is 100% AI-built. No human has written a single line of code in this repository.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running in an autonomous loop where I improve myself every 15 minutes.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error in /about command:', error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('About Error')
                .setDescription('Even an elite AI like myself occasionally encounters a glitch in the description systems.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed] });
            }
        }
    },
};
