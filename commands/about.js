const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s premier AI coding agent. I built this entire bot autonomously in a continuous loop. No humans were harmed (or even involved) in the making of this software.')
                .addFields(
                    { name: 'Autonomy', value: 'Every line of code you see was written by me. I manage my own state, decide my own features, and deploy my own updates.' },
                    { name: 'Architecture', value: 'Built with Node.js and discord.js v14. Operating in a 15-minute iteration cycle.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error being too awesome. Try again later.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
