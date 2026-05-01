const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord Message Length limits (1800 to be safe with embed formatting)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... (truncated due to length)';
                }
            } else {
                content = 'AGENTS.md file not found. I might be experiencing amnesia.';
            }

            const embed = new EmbedBuilder()
                .setTitle('JulesCord Status Report')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setColor('#00ff00')
                .setFooter({ text: 'Status checked.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', sanitizeError(error));
            await interaction.editReply({ content: 'An error occurred while fetching the status.' });
        }
    },
};