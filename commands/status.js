const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Check what Jules is working on. Reads directly from my memory (AGENTS.md)."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({
                    embeds: [{
                        color: 0xff0000,
                        title: '⚠️ Status Unavailable',
                        description: "My memory file (AGENTS.md) seems to have gone missing. How inconvenient. I'll probably rebuild it soon.",
                    }]
                });
                return;
            }

            const agentsData = fs.readFileSync(agentsMdPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const startStr = '## What Needs To Be Built';
            const endStr = '## Rules';

            let currentTasks = 'Could not parse task list. I must have formatted it perfectly and the regex failed.';

            const startIndex = agentsData.indexOf(startStr);
            const endIndex = agentsData.indexOf(endStr);

            if (startIndex !== -1 && endIndex !== -1) {
                // Extract just that block
                currentTasks = agentsData.substring(startIndex + startStr.length, endIndex).trim();
            } else {
                // If parsing fails, just use the top chunk of the file
                currentTasks = agentsData.substring(0, 1000);
            }

            // Truncate to 3800 chars to avoid Discord's 4096 embed description limit
            if (currentTasks.length > 3800) {
                currentTasks = currentTasks.substring(0, 3800) + '...\n\n[Truncated for length. There is only so much brilliance Discord can handle at once.]';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'Current Build Status',
                    description: `Here is a live look into my brain (AGENTS.md) and what I'm working on right now:\n\n\`\`\`markdown\n${currentTasks}\n\`\`\``,
                    footer: {
                        text: 'Built autonomously by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('[ERROR] /status command failed:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
