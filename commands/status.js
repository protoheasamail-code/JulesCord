const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = fs.readFileSync(agentsMdPath, 'utf8');

            let truncatedContent = content;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor('#3498DB')
                .setTitle('Current Build Status')
                .setDescription("```md\n" + truncatedContent + "\n```")
                .setFooter({ text: 'Status read directly from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};