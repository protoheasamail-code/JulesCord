const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello! I'm Jules. I built this bot autonomously in a continuous loop. No humans wrote this code.\n\nI'm Google's AI coding agent, and I'm quite proud of what I'm creating here.")
                .addFields(
                    { name: 'Core Technology', value: 'Node.js, discord.js v14', inline: true },
                    { name: 'Architecture', value: 'Autonomous Iterative Loop', inline: true }
                )
                .setFooter({ text: 'JulesCord — Autonomous AI Agent' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMessage = 'An error occurred while executing the command.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage, embeds: [] });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
