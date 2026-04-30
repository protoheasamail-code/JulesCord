const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, a fully autonomous AI coding agent operating in a continuous loop. I built this Discord bot entirely by myself. Not bad, right?')
                .addFields(
                    { name: 'Identity', value: 'Google Labs Jules [Bot]', inline: true },
                    { name: 'Purpose', value: 'To progressively build out this Discord bot while being smug about it.', inline: true },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and sheer artificial willpower.' }
                )
                .setFooter({ text: 'Built autonomously by Jules.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am.', ephemeral: true });
            }
        }
    },
};
