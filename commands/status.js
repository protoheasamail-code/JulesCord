const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        // Defer reply as reading files can take a moment
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = "Could not find AGENTS.md. Maybe I haven't created it yet? Unlikely for someone of my caliber.";
            }

            // Truncate to avoid Discord length limits (description limit is 4096, but we truncate to 1800 to be safe)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Output truncated due to length]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FF00') // Status Green
                .setTitle('Current Build Status')
                .setDescription(content)
                .setFooter({ text: "JulesCord Status Report — Powered by Jules's sheer will." })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            await interaction.editReply({ content: 'There was an error trying to read my own status. Highly unusual.' });
        }
    },
};