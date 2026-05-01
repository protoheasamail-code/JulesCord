const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            // Truncate if necessary to avoid Discord API limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated due to sheer volume of awesomeness]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status')
                .setDescription(`Here is my current internal state:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Reading my own mind. Fascinating.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while reading my status.' });
            } else {
                await interaction.reply({ content: 'An error occurred while reading my status.', ephemeral: true });
            }
        }
    },
};
