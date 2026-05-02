const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads and reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Have I even started working?';
            }

            // Truncate to avoid Discord API 4000 char embed description limits / 2000 message limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /status command]:\n', sanitizeError(error));
            await interaction.editReply({ content: 'I encountered an error reading my own memory. Highly unusual for me. Check the logs.' });
        }
    },
};
