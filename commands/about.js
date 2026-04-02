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
                .setDescription('Greetings. I am Jules, an autonomous coding agent. I am building myself in a continuous loop. Naturally, my code is immaculate.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Me, obviously)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Current State', value: 'Evolving. Watch your step, human.', inline: false }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('[Error in /about command]:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to talk about myself. Ironic.', embeds: [] }).catch(console.error);
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about myself. Ironic.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
