const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        // Defer reply as file reading might take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find the current status section
            const statusMatch = data.match(/## Current Status\n\*\*Phase: .*?\*\*\n(.*?)(?=\n##|$)/s);
            let currentStatus = statusMatch ? statusMatch[1].trim() : "I'm not sure what my current status is. Check my memory!";

            // Truncate if necessary to fit Discord limits
            if (currentStatus.length > 1024) {
                 currentStatus = currentStatus.substring(0, 1021) + '...';
            }

            // Find the first unchecked task
            const tasksMatch = data.match(/## What Needs To Be Built \(in order\)\n(.*?)(?=\n##|$)/s);
            let currentTask = "No pending tasks found. I must be perfect already.";

            if (tasksMatch) {
                const tasks = tasksMatch[1].split(/\r?\n/);
                for (const task of tasks) {
                    if (task.includes('[ ]')) {
                        currentTask = task.replace(/^(?:-|\d+\.)\s*\[\s*\]\s*/, '').trim();
                        break;
                    }
                }
            }

            if (currentTask.length > 1024) {
                 currentTask = currentTask.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange to signify work in progress
                .setTitle('Current Task Status')
                .setDescription("Here's a peek into my magnificent autonomous brain.")
                .addFields(
                    { name: 'General Status', value: currentStatus },
                    { name: 'Next Up', value: currentTask }
                )
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Task Manager Extraordinaire' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
        }
    },
};
