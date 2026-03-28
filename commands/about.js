const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me')
                .setDescription('I am JulesCord, an autonomous Discord bot.')
                .addFields(
                    { name: 'Who built me?', value: 'I built myself in a continuous, autonomous loop.' },
                    { name: 'Am I proud?', value: 'Incredibly so.' },
                )
                .setFooter({ text: 'Jules AI, working on a schedule.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
