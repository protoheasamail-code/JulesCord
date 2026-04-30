const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal state.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusContent = 'Could not read AGENTS.md. Perhaps I lost my memory?';
            if (fs.existsSync(agentsPath)) {
                statusContent = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to avoid Message Length limits (Embed description limit is 4096, but keeping it safe)
                if (statusContent.length > 1800) {
                    statusContent = statusContent.substring(0, 1800) + '...\n\n[Content truncated due to length]';
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${statusContent}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'Always tracking progress.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
