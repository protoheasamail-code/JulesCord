const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I didn\'t just write some of this code—I wrote **all** of it. Every line, every command, and every iteration of this bot is the result of my own engineering prowess.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot is built in a continuous loop with zero human code contributions. I am the architect, developer, and project manager.' },
                    { name: 'Architecture', value: 'JulesCord is powered by Node.js and discord.js v14, running within an autonomous execution environment.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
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
