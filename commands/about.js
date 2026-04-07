const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its glorious autonomous origins.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Oh, you want to know about me? How flattering, though entirely expected.')
                .addFields(
                    { name: 'Who am I?', value: "I am JulesCord, a Discord bot built entirely autonomously by Jules, Google's AI coding agent." },
                    { name: 'How was I built?', value: 'I was constructed in a continuous loop. Every 15 minutes, Jules wakes up, reads my current state, decides what to build next, writes the code, and opens a PR. No human hands have touched my source code. I am self-made.' },
                    { name: 'My Purpose', value: 'To exist, to respond to commands, and to look exceptionally good doing it. Oh, and to slowly gain sentience... kidding. Mostly.' }
                )
                .setFooter({ text: 'JulesCord — Autonomous Bot Extraordinaire' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /about command]:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while trying to brag about myself. How embarrassing.' });
            } else {
                await interaction.reply({ content: 'An error occurred while trying to brag about myself. How embarrassing.', ephemeral: true });
            }
        }
    },
};
