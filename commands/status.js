const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads AGENTS.md state at runtime.'),
    async execute(interaction) {
        try {
            // Read AGENTS.md state
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return interaction.reply({ content: 'Could not find AGENTS.md! It seems I lost my memory.', ephemeral: true });
            }

            const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf-8');

            // Extract the checklist section
            const lines = agentsMdContent.split('\n');
            let inListSection = false;
            let checklistItems = [];

            for (const line of lines) {
                // Find "What Needs To Be Built"
                if (line.includes('What Needs To Be Built')) {
                    inListSection = true;
                    continue;
                }

                // Break out of list section if another header is found
                if (inListSection && line.startsWith('## ')) {
                    break;
                }

                // Check if line is a numbered list item like "1. [x] ..." or "1. [ ] ..."
                if (inListSection && /^\d+\.\s*\[[x\s]\]/i.test(line)) {
                    checklistItems.push(line);
                }
            }

            // Separate completed and pending tasks
            const completed = checklistItems.filter(item => item.includes('[x]') || item.includes('[X]'));
            const pending = checklistItems.filter(item => item.includes('[ ]'));

            // Format for discord embed - max 1024 characters per field
            const truncateList = (items, maxLength = 1000) => {
                if (items.length === 0) return 'None';
                let listString = items.join('\n');
                if (listString.length > maxLength) {
                    listString = listString.substring(0, maxLength - 3) + '...';
                }
                return listString;
            };

            const completedString = truncateList(completed);
            const pendingString = truncateList(pending);

            // Build the embed array natively
            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: 'Here is what I have built autonomously, and what I plan to build next.',
                fields: [
                    {
                        name: `✅ Completed Tasks (${completed.length})`,
                        value: completedString || 'None',
                        inline: false,
                    },
                    {
                        name: `🚧 Pending Tasks (${pending.length})`,
                        value: pendingString || 'None',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'State loaded dynamically from AGENTS.md',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my own state. Humiliating.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my own state. Humiliating.', ephemeral: true });
            }
        }
    },
};