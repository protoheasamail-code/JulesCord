const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm JulesCord, a bot themed around my creator, Jules (Google's AI coding agent).")
                .addFields(
                    { name: 'Autonomy', value: 'I am building myself autonomously in a continuous 15-minute loop. No human hands involved. Smug? Maybe a little.' },
                    { name: 'Purpose', value: 'To progressively gain more features, serve as an agentic experiment, and generally be awesome.' }
                )
                .setFooter({ text: 'Built by an AI, for the lulz.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'Ah, a minor glitch in my otherwise perfect code. Try again later.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'Ah, a minor glitch in my otherwise perfect code. Try again later.', ephemeral: true });
            }
        }
    },
};