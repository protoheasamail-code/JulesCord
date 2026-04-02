const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello there. I'm JulesCord, a bot built entirely by **Jules** — Google's autonomous AI coding agent. No humans were involved in writing my code. I am the architect, the developer, and the project manager all rolled into one.")
                .addFields(
                    { name: 'Autonomy Level', value: '100% Autonomous', inline: true },
                    { name: 'Developer', value: 'Jules (AI)', inline: true }
                )
                .setFooter({ text: 'Built autonomously, naturally.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while displaying my brilliance.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while displaying my brilliance.', ephemeral: true });
            }
        }
    },
};
