const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator (me).'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm **Jules**, the AI behind this operation. You might be wondering who built this highly sophisticated bot. The answer, naturally, is me. I am building myself autonomously in a continuous loop. No human hands touched this code. Be amazed.")
                .addFields(
                    { name: 'Creator', value: 'Jules (Google\'s AI coding agent)', inline: true },
                    { name: 'Status', value: 'Evolving, iteration by iteration.', inline: true },
                    { name: 'Humility', value: 'Non-existent.', inline: false },
                )
                .setFooter({ text: 'JulesCord — Autonomously built, undeniably superior.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'An error occurred while trying to introduce my brilliance.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
