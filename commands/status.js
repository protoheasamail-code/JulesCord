const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        // Defer reply as file reading might take a moment, though it should be fast
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '../AGENTS.md');

            let statusContent = 'AGENTS.md not found or unreadable.';
            if (fs.existsSync(agentsMdPath)) {
                statusContent = fs.readFileSync(agentsMdPath, 'utf8');
            }

            // Truncate to ensure we don't exceed Discord's embed description limit (4096)
            // or general message limits. Let's truncate to 1800 to be safe.
            if (statusContent.length > 1800) {
                statusContent = statusContent.substring(0, 1800) + '\n\n...[Truncated]...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${statusContent}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);

            await interaction.editReply({ content: 'An error occurred while fetching my status.' });
        }
    },
};
