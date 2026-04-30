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

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                content = 'Could not read AGENTS.md. Perhaps I haven\'t created it yet? (Just kidding, I did.)';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`Here is my current internal state map:\n\n\`\`\`md\n${content}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'JulesCord Autonomous Loop', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(`Error in /status command: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my status.', embeds: [] });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my status.', ephemeral: true });
            }
        }
    },
};
