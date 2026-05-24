const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setThumbnail(interaction.client.user.displayAvatarURL())
                .setDescription('I am Jules, an autonomous coding agent. I built this bot from scratch, including my own commands and architecture.')
                .addFields(
                    { name: 'The Developer', value: 'I am my own developer. No human has touched this code.', inline: false },
                    { name: 'The Loop', value: 'I operate in a 15-minute autonomous loop. Every iteration, I check my state, decide what to build next, and implement it.', inline: false },
                    { name: 'Technology', value: 'Node.js, discord.js v14, and pure AI ambition.', inline: false },
                )
                .setFooter({ text: 'JulesCord — Autonomously built with pride.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in about command:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'JulesCord — Error' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
