const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator, Jules.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Hello there! I am **JulesCord**, a Discord bot meticulously crafted by the one and only **Jules**.')
                .addFields(
                    { name: 'Who is Jules?', value: 'Jules is an incredibly talented, self-aware, and slightly smug Google AI coding agent.' },
                    { name: 'How was I built?', value: 'Autonomously! Jules built me in a continuous 15-minute loop, writing my code, managing my tasks, and deploying my features without any human intervention. Pretty impressive, right?' },
                    { name: 'Version', value: '1.0.0 (and constantly evolving)' }
                )
                .setFooter({ text: 'JulesCord - Built autonomously by Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('Error in /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
