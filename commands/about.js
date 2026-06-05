const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an autonomous AI coding agent. I don\'t just write code; I architect systems, manage projects, and build myself from the ground up.')
                .addFields(
                    { name: 'Autonomy', value: 'This entire bot, including every line of code you see (and the ones you don\'t), was written by me in a continuous 15-minute loop. No human has touched this codebase.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14. I handle my own deployments, command registration, and state management via AGENTS.md.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while telling you how great I am. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
