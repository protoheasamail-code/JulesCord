const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                content = 'Could not read AGENTS.md file.';
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [truncated]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'Status from AGENTS.md' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            try {
                if (interaction.deferred || interaction.replied) {
                    await interaction.editReply({ content: 'An error occurred while fetching the status.' });
                } else {
                    await interaction.reply({ content: 'An error occurred while fetching the status.', ephemeral: true });
                }
            } catch (replyError) {
                console.error('Failed to send error reply:', sanitizeError(replyError));
            }
        }
    },
};
