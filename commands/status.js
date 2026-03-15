const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my memory file.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';
            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Unable to read AGENTS.md. I guess my memory is a bit foggy right now.';
            }

            // Extract the Current Status section
            let statusSection = 'Status unknown';
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            if (statusMatch && statusMatch[1]) {
                statusSection = statusMatch[1].trim();
            }

            // Extract what needs to be built next
            let nextTasks = 'No tasks found';
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            if (tasksMatch && tasksMatch[1]) {
                nextTasks = tasksMatch[1].trim();
            }

            // Discord embed fields have a strict 1024 character limit.
            // When wrapping in code blocks, we add 8 characters (```...``` + newlines).
            // We calculate the maximum allowed content to safely truncate without exceeding 1024.
            const MAX_FIELD_LENGTH = 1024;
            const CODE_BLOCK_OVERHEAD = 8;
            const maxContentLength = MAX_FIELD_LENGTH - CODE_BLOCK_OVERHEAD - 3; // -3 for '...'

            if (nextTasks.length > maxContentLength) {
                nextTasks = nextTasks.substring(0, maxContentLength) + '...';
            }

            if (statusSection.length > MAX_FIELD_LENGTH) {
                statusSection = statusSection.substring(0, MAX_FIELD_LENGTH - 3) + '...';
            }

            const embed = {
                color: 0x00ff00,
                title: '📊 Jules Build Status',
                description: 'Here is what I am currently working on based on my latest AGENTS.md state file.',
                fields: [
                    {
                        name: 'Current Phase Status',
                        value: statusSection,
                        inline: false
                    },
                    {
                        name: 'Roadmap & Checklist',
                        value: `\`\`\`markdown\n${nextTasks}\n\`\`\``,
                        inline: false
                    }
                ],
                footer: {
                    text: 'JulesCord • Autonomous Loop Reporting'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while fetching my status!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while fetching my status!', ephemeral: true });
            }
        }
    },
};
