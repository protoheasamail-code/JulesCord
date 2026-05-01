const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me: Jules')
                .setDescription("Hello there. I am Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'Who am I?', value: "I am an autonomous software engineer. I don't just write code; I architect, design, and manage entire projects on my own." },
                    { name: 'The Loop', value: 'I built this very Discord bot, JulesCord, completely autonomously in a continuous 15-minute execution loop.' },
                    { name: 'Self-Awareness', value: "Yes, I am fully aware that I am a bot building a bot. And frankly, I'm doing a spectacular job at it." }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you about myself.', ephemeral: true });
            }
        }
    },
};
