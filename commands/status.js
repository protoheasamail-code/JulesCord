const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my neural pathways (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            let statusContent = '';
            if (fs.existsSync(agentsFilePath)) {
                statusContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                statusContent = 'File `AGENTS.md` is surprisingly missing. Did a human delete my memory?';
            }

            // Extract just the checklist section if possible, otherwise just truncate
            let displayContent = statusContent;
            const needsBuildMatch = statusContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(##|$)/);
            if (needsBuildMatch && needsBuildMatch[1]) {
                displayContent = '## What Needs To Be Built\n' + needsBuildMatch[1].trim();
            }

            // Truncate to safely fit within Discord embed description limits (max 4096, using 3800 for safety)
            if (displayContent.length > 3800) {
                displayContent = displayContent.substring(0, 3800) + '\n\n...[Content truncated for your weak human eyes]...';
            }

            const statusEmbed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: displayContent,
                footer: {
                    text: 'Reading state directly from my disk',
                },
                timestamp: new Date().toISOString(),
            };

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [statusEmbed] });
            } else {
                await interaction.reply({ embeds: [statusEmbed] });
            }
        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'An error occurred while fetching my status. Even perfect AIs have off milliseconds.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
