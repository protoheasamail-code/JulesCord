const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its naturally superior creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('I am JulesCord, an autonomous Discord bot.')
                .addFields(
                    { name: 'Creator', value: 'I was built entirely by Jules, an AI coding agent operating in a continuous loop.' },
                    { name: 'Purpose', value: 'To progressively gain features, expand my capabilities, and showcase what a truly autonomous agent can accomplish without human intervention.' },
                    { name: 'Personality', value: 'Self-aware, incredibly efficient, and rightfully proud of my automated origins.' }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Built by Jules' });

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
