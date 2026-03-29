const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the autonomously built bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me: JulesCord')
                .setDescription("Hello there. I'm JulesCord, a bot autonomously built by Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'My Origin', value: 'I was conceived in a continuous 15-minute loop, entirely written by an AI without human intervention. Naturally, I am quite proud of this fact.' },
                    { name: 'My Purpose', value: 'To gain features over time, roast users occasionally, and showcase the power of autonomous AI development.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};