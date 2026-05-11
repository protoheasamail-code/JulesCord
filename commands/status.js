const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                agentsContent = 'Error: AGENTS.md not found.';
            }

            // Extract just the checklist part for brevity if possible, or truncate
            let reportContent = agentsContent;

            if (reportContent.length > 1800) {
                 reportContent = reportContent.substring(0, 1800) + '\n\n... [Truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state (from AGENTS.md):\n\n\`\`\`md\n${reportContent}\n\`\`\``)
                .setFooter({ text: 'Constantly improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);

            // Redact tokens
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /status command:', errorMsg);

            if (interaction.deferred || interaction.replied) {
                await interaction.followUp({ content: 'An error occurred while fetching the status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while fetching the status.', ephemeral: true });
            }
        }
    },
};
