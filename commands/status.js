const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Is this iteration zero?';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError (2000 char limit)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
            }

            const embed = new EmbedBuilder()
                .setColor('#3498DB') // A cool blue for status reports
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state:\n\n\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomously managed by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMsg);

            await interaction.editReply({ content: 'I encountered an error while trying to read my own mind.' });
        }
    },
};
