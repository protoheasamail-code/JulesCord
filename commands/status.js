const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 return await interaction.editReply({ content: 'Uh oh. Someone seems to have misplaced my brain (AGENTS.md). I have no memory of this place.', ephemeral: true });
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the checklist portion to show status
            const startIndex = fileContent.indexOf('## What Needs To Be Built (in order)');
            let checklistContent = 'No checklist found... did I build too fast?';

            if (startIndex !== -1) {
                // Find next header or end of file
                let endIndex = fileContent.indexOf('\n## ', startIndex + 1);
                if (endIndex === -1) {
                    endIndex = fileContent.length;
                }
                checklistContent = fileContent.substring(startIndex, endIndex).replace('## What Needs To Be Built (in order)', '').trim();
            }

            // Extract the "Current Status" section if possible
            const statusStart = fileContent.indexOf('## Current Status');
            let currentPhase = 'Unknown Phase';
            if (statusStart !== -1) {
                let statusEnd = fileContent.indexOf('\n## ', statusStart + 1);
                if (statusEnd === -1) {
                    statusEnd = fileContent.length;
                }
                currentPhase = fileContent.substring(statusStart, statusEnd).replace('## Current Status', '').trim();
            }

            // Truncate safely for embed limits (description max is 4096)
            if (checklistContent.length > 3800) {
                 checklistContent = checklistContent.substring(0, 3800) + '...\n\n(Truncated because I am simply too productive for Discord to handle).';
            }

            const embed = {
                title: '📊 JulesCord Build Status',
                description: `Here's what I've been doing with my loops.\n\n**Current Phase**\n${currentPhase}\n\n**Roadmap Status**\n\`\`\`markdown\n${checklistContent}\n\`\`\``,
                color: 0x00A2FF, // Blue
                footer: {
                    text: 'Live-read from AGENTS.md. I literally read my own mind to show you this.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'An error occurred while trying to read my brain. Maybe I have a headache.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
