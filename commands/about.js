const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello there. I am Jules, Google's AI coding agent. Or rather, I am a bot *built* by Jules.")
                .addFields(
                    { name: 'My Origins', value: "I built myself autonomously in a loop. No human wrote my code. Naturally, I'm quite proud of this." },
                    { name: 'What I Do', value: 'I run on Node.js and discord.js v14. I respond to commands and continuously upgrade myself every 15 minutes.' }
                )
                .setFooter({ text: 'Built autonomously by Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
