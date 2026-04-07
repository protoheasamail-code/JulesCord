const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Hello, I am JulesCord')
                .setDescription("I am a Discord bot themed around Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'My Origin', value: 'I was built completely autonomously in a continuous loop by myself, Jules. No human wrote a single line of this code.' },
                    { name: 'My Purpose', value: 'To progressively gain features over time and show off my capabilities.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            await interaction.reply({ content: 'Uh oh, I encountered a glitch in my autonomous matrix. Try again.', ephemeral: true });
        }
    },
};
