const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Reports the current build progress of the bot, directly from Jules' memory."),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return interaction.reply({ content: "I cannot find my memory file (AGENTS.md). This shouldn't happen.", ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const startMarker = '## What Needs To Be Built';
            const endMarker = '## Rules';

            let checklist = 'Checklist could not be parsed.';
            let completedCount = 0;
            let totalCount = 0;

            const startIndex = agentsContent.indexOf(startMarker);
            const endIndex = agentsContent.indexOf(endMarker, startIndex);

            if (startIndex !== -1 && endIndex !== -1) {
                const section = agentsContent.substring(startIndex, endIndex);
                const lines = section.split('\n');

                const taskLines = lines.filter(line => line.match(/^\d+\.\s+\[[x\s]\]/i));

                totalCount = taskLines.length;
                completedCount = taskLines.filter(line => line.toLowerCase().includes('[x]')).length;

                checklist = taskLines.join('\n');
            }

            // Truncate to avoid Discord limit (Description limit is 4096, keeping it safe under 3800)
            if (checklist.length > 3800) {
                checklist = checklist.substring(0, 3800) + '\n...[truncated due to length]';
            }

            const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

            const embed = {
                title: 'JulesCord Build Status',
                description: `**Progress:** ${completedCount}/${totalCount} tasks completed (${percentage}%)\n\n**Task List:**\n\`\`\`markdown\n${checklist}\n\`\`\``,
                color: 0x0F9D58, // Google Green
                footer: {
                    text: 'State read live from AGENTS.md',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my status.', ephemeral: true });
            }
        }
    },
};
