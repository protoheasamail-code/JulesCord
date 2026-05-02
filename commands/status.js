const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                // Truncate to avoid 2000 character limit for Discord embeds/messages
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... (truncated)';
                }
            } else {
                content = 'AGENTS.md file not found. Have I lost my memory?';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`Here is what my memory says about the current state of the project:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomous Progress', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', sanitizeError(error));
            await interaction.editReply({ content: 'An error occurred while fetching my status.' }).catch(() => {});
        }
    },
};
