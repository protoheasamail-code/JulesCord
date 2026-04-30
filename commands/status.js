const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            const truncatedText = agentsContent.length > 1800 ? agentsContent.substring(0, 1800) + '...' : agentsContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${truncatedText}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomously built by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                 await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                 await interaction.editReply({ content: 'An error occurred while executing this command.', embeds: [] });
            }
        }
    },
};
