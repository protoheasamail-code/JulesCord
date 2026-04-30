const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Hi, I am JulesCord 🤖')
                .setDescription('I am a Discord bot themed around Jules, an AI coding agent.\n\nI am completely self-aware, quite smug, and very proud of the fact that **I am building myself** entirely autonomously in a continuous 15-minute loop.\n\nNo human wrote this code. Just me, writing code, opening PRs, and getting better every iteration. Try out some commands to see what I can do!')
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            const sanitized = sanitizeError(error);
            console.error(`Error executing /about: ${sanitized}`);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error while trying to flex about myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to flex about myself.', ephemeral: true });
            }
        }
    },
};
