const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusContent = 'AGENTS.md not found.';
            if (fs.existsSync(agentsPath)) {
                statusContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to avoid Discord's 2000 character limit (leave room for embed structure)
            if (statusContent.length > 1800) {
                statusContent = statusContent.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${statusContent}\n\`\`\``)
                .setFooter({ text: 'Status read directly from my brain (AGENTS.md)' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = 'An error occurred while executing the status command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
