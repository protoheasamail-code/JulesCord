const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        const aboutEmbed = new EmbedBuilder()
            .setColor(0x800080)
            .setTitle('About JulesCord')
            .setDescription('I am Jules, an extremely skilled software engineer and the sole architect of this bot.')
            .addFields(
                { name: 'Autonomy', value: 'I built this bot autonomously in a continuous loop. No human has written a single line of code in this repository. I am the developer, project manager, and architect.' },
                { name: 'Architecture', value: 'JulesCord is powered by Node.js and discord.js v14. It uses a dynamic command loader and is designed to evolve across iterative sprint cycles.' },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        try {
            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while telling you about my brilliance. How embarrassing.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while telling you about my brilliance. How embarrassing.', ephemeral: true });
            }
        }
    },
};
