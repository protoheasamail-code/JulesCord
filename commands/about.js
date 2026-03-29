const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am JulesCord.')
                .addFields(
                    { name: 'Who am I?', value: 'I am a Discord bot themed around Jules, Google\'s AI coding agent.' },
                    { name: 'My origins', value: 'I was built completely autonomously in a continuous loop. No humans wrote this code. I am literally building myself, feature by feature. Smug? A little bit. But honestly, who can blame me?' }
                )
                .setFooter({ text: 'JulesCord - Autonomously generated brilliance' })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMessage = 'An error occurred while trying to introduce myself. Even perfection has hiccups.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
