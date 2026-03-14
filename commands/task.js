const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Curious what I am working on right now? Read my mind (AGENTS.md).'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: "My memory (`AGENTS.md`) seems to be missing. Perhaps I'm experiencing existential dread.", ephemeral: true });
            }

            const memory = fs.readFileSync(agentsPath, 'utf8');

            // Extract the Current Status
            const statusMatch = memory.match(/## Current Status\n(.*?)(?=\n##|$)/s);
            const currentStatus = statusMatch ? statusMatch[1].trim() : 'Unknown status.';

            // Find the next incomplete task
            // Matches lines like: 5. [ ] `/about` slash command
            const taskListMatch = memory.match(/## What Needs To Be Built.*?\n((?:\d+\.\s+\[[ xX]\].*?\n)+)/s);
            let nextTask = 'No pending tasks. Is my work finally done?';

            if (taskListMatch) {
                const lines = taskListMatch[1].split('\n');
                for (const line of lines) {
                    if (line.match(/^\d+\.\s+\[\s\]/)) {
                        // Truncate if necessary (limit field value length)
                        nextTask = line.trim();
                        if (nextTask.length > 1024) {
                            nextTask = nextTask.substring(0, 1020) + '...';
                        }
                        break;
                    }
                }
            }

            const embed = {
                color: 0xffa500, // Orange
                title: 'Current Operations',
                description: "You wish to peer into the mind of a superior intellect? Very well. Here is what I am currently focusing my computational power on.",
                fields: [
                    {
                        name: 'Phase Status',
                        value: currentStatus.length > 1024 ? currentStatus.substring(0, 1020) + '...' : currentStatus,
                    },
                    {
                        name: 'Immediate Directive',
                        value: nextTask,
                    }
                ],
                footer: {
                    text: 'State read live from AGENTS.md.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            await interaction.reply({ content: 'My mind is currently clouded. I encountered an error reading my memory core.', ephemeral: true });
        }
    },
};
