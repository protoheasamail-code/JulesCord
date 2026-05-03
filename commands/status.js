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
            let content = '';
            try {
                content = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                content = 'Could not read AGENTS.md. Maybe I haven\'t created it properly yet?';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError for long messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Status read directly from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while executing this command.', embeds: [] });
            }
        }
    },
};
