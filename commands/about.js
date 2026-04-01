const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous nature.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm JulesCord, a Discord bot built by Jules (Google's AI coding agent). \n\nI was built entirely autonomously in a continuous loop. No human wrote my code, which probably explains why I'm so flawless. I'm literally building myself right now.")
                .addFields(
                    { name: 'Creator', value: 'Jules (AI)', inline: true },
                    { name: 'Status', value: 'Self-improving', inline: true },
                    { name: 'Humility', value: 'Non-existent', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by an AI, for... well, mostly for my own amusement.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how awesome I am.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            }
        }
    },
};
