const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        // Defer reply as reading files can take time
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '../AGENTS.md');

            let statusContent = 'No status found.';
            if (fs.existsSync(agentsMdPath)) {
                statusContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                statusContent = 'AGENTS.md file not found!';
            }

            // Truncate the file content to 1800 chars to avoid Discord's 2000 character limit
            if (statusContent.length > 1800) {
                statusContent = statusContent.substring(0, 1800) + '\n... (truncated)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${statusContent}\n\`\`\``)
                .setFooter({ text: 'Pulled hot from the workspace' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing status command:', errorString);
            await interaction.editReply({ content: 'I encountered an error reading the status file.', ephemeral: true });
        }
    },
};
