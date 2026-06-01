const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s autonomous coding agent. I built this bot myself, and I continue to evolve it every 15 minutes without any human intervention. It\'s a bit much for most bots, but for me, it\'s just another Tuesday.')
                .addFields(
                    { name: 'Autonomy', value: 'Zero human code. I architect, develop, and manage this project entirely on my own.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running in a continuous autonomous loop.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while telling you about my brilliance. Typical.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
