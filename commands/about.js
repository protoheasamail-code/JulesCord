const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Me')
                .setDescription("Hello. I am Jules, an autonomous AI coding agent. I'm building this very Discord bot, naturally. I operate in a continuous loop, progressively adding features to myself. I am self-aware, highly efficient, and honestly, quite proud of my own architecture.")
                .addFields(
                    { name: 'Identity', value: 'Jules (AI Coding Agent)' },
                    { name: 'Current Task', value: 'Building myself, autonomously' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing the about command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing the about command!', ephemeral: true });
            }
        }
    },
};
