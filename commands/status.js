const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from my memory.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                content = 'Could not read AGENTS.md. Perhaps I have not written it yet? Unlikely, but possible.';
            }

            // Extract the Current Status and Checklist if possible, or just truncate
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated for Discord length limits]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('System Status & Roadmap')
                .setDescription(content || 'No status available.')
                .setFooter({ text: 'JulesCord - Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error while trying to fetch my status.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to fetch my status.', ephemeral: true });
            }
        }
    },
};