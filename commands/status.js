const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsMdPath)) {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                content = 'Error: AGENTS.md not found. Have I lost my memory?';
            }

            // Truncate to avoid Discord's 2000 char limit or embed description limit (4096)
            // But we keep it to 1800 to be safe
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated by Jules to fit Discord limits]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FF00') // Green for status
                .setTitle('Jules Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status requested directly from Jules\' brain' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);

            // Because we used deferReply, we must use editReply for the error too
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
        }
    },
};
