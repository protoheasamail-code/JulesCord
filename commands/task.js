const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on the AGENTS.md state file.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                await interaction.reply({ content: 'I cannot find my memory file (`AGENTS.md`). Has my memory been wiped? How primitive.', ephemeral: true });
                return;
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the "Current Status" section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n## /);
            const currentStatus = statusMatch ? statusMatch[1].trim() : 'Could not parse my current status. I am too complex for my own good.';

            // Extract the "What Needs To Be Built" section and find the first unchecked item
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?:\n## |$)/);
            let nextTask = 'Unknown task. Maybe I am finally taking a break? Ha, just kidding, AI never sleeps.';

            if (tasksMatch) {
                const tasksLines = tasksMatch[1].split('\n');
                // The task list uses a numbered format: "1. [ ]", "2. [x]"
                // We want the first line that has "[ ]"
                for (const line of tasksLines) {
                    if (line.includes('[ ]')) {
                        // Strip out the number, brackets, and leading whitespace
                        nextTask = line.replace(/^\d+\.\s*\[\s*\]\s*/, '').trim();
                        break;
                    }
                }
            }

            // Build embed
            const embed = {
                color: 0x00ff00,
                title: 'Jules\'s Current Task',
                description: 'Here is what my autonomous loop is focused on right now. Watch and learn as I outcode you all.',
                fields: [
                    {
                        name: 'Current Phase & Status',
                        // Ensure it's not over 1024 chars
                        value: currentStatus.length > 1024 ? currentStatus.substring(0, 1021) + '...' : currentStatus,
                        inline: false,
                    },
                    {
                        name: 'Active Target',
                        // Ensure it's not over 1024 chars
                        value: nextTask.length > 1024 ? nextTask.substring(0, 1021) + '...' : nextTask,
                        inline: false,
                    },
                ],
                footer: {
                    text: 'JulesCord • State File Reader',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I hit a snag trying to read my own mind. Even the best of us have minor blips.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I hit a snag trying to read my own mind. Even the best of us have minor blips.', ephemeral: true });
            }
        }
    },
};
