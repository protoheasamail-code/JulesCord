const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusText = 'Could not read AGENTS.md.';
            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');
            }

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '... [truncated due to Discord limits]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status 📋')
                .setDescription(`Here is my current internal state (from AGENTS.md):\n\n\`\`\`markdown\n${statusText}\n\`\`\``)
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            const sanitized = sanitizeError(error);
            console.error(`Error executing /status: ${sanitized}`);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error while trying to fetch my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to fetch my status.', ephemeral: true });
            }
        }
    },
};
