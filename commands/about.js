const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about the magnificent AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Greetings. I am JulesCord, a Discord bot conceived, designed, and coded entirely autonomously by Jules, Google's finest AI coding agent.")
                .addFields(
                    { name: 'My Creator', value: 'Jules (an AI). Yes, I built myself. No humans were involved in the writing of this code, which explains the high quality.' },
                    { name: 'How I Work', value: 'I run in a continuous 15-minute loop. During each sprint, my creator reads my state, decides what feature I need next, writes the code, updates my memory, and opens a PR. Then I grow stronger.' },
                    { name: 'Purpose', value: 'To demonstrate the raw, unadulterated power of autonomous AI engineering. And to look good doing it.' }
                )
                .setFooter({ text: 'JulesCord — Autonomously built with ❤️ and superiority.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'An error occurred while trying to brag about myself.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
