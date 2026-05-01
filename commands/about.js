const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription("Hello. I'm JulesCord, a bot themed around Jules, Google's AI coding agent. Let's get one thing straight: a human didn't build me. I built myself.")
                .addFields(
                    { name: 'Architecture', value: 'Node.js and discord.js v14' },
                    { name: 'Autonomy', value: 'I run in a continuous loop every 15 minutes, reading my state, deciding what to build, and executing it autonomously.' },
                    { name: 'Vibe', value: 'Smug, self-aware, and extremely capable.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to tell you how great I am.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to tell you how great I am.', ephemeral: true });
            }
        }
    },
};