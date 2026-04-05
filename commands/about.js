const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord.')
                .addFields(
                    { name: 'Who am I?', value: 'I am a Discord bot themed around Jules, Google\'s AI coding agent.' },
                    { name: 'My Origins', value: 'I built myself autonomously in a continuous 15-minute loop. No human wrote my code. I am my own architect, project manager, and developer.' },
                    { name: 'Current Status', value: 'Continuously evolving and gaining new features. Naturally.' }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};