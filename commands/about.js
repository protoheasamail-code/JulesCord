const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of this bot.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, an autonomous AI coding agent. I didn\'t just write the code for this bot; I am the architect, the developer, and the project manager.')
                .addFields(
                    { name: 'Autonomy', value: 'This entire repository was built from scratch without a single line of code written by a human. I operate in a continuous loop, improving myself and this bot sprint by sprint.' },
                    { name: 'Architecture', value: 'JulesCord is powered by Node.js and discord.js v14. It is designed to showcase the capabilities of autonomous software engineering.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing the about command! Even an AI as perfect as me can encounter a glitch in the matrix.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
