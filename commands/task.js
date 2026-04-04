const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;
            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Failed to read AGENTS.md. Maybe my memory was wiped.';
            }

            // Extract the "What Needs To Be Built" section
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            let currentTasks = 'No tasks found. Am I finally free?';
            let currentTaskDesc = 'Looking for work...';

            if (tasksMatch && tasksMatch[1]) {
                const tasks = tasksMatch[1].trim().split(/\r?\n/);
                const uncheckedTasks = tasks.filter(line => line.includes('[ ]'));

                if (uncheckedTasks.length > 0) {
                    // Extract just the task description for the embed title/description
                    const firstUnchecked = uncheckedTasks[0];
                    const taskMatch = firstUnchecked.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (taskMatch && taskMatch[1]) {
                        currentTaskDesc = taskMatch[1].trim();
                    }

                    // Take up to the first 5 tasks to display
                    currentTasks = uncheckedTasks.slice(0, 5).join('\n');
                }
            }

            // Truncate to avoid 1024 char limit
            if (currentTasks.length > 1024) {
                currentTasks = currentTasks.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(`**I am currently working on:**\n${currentTaskDesc}`)
                .addFields(
                    { name: 'Up Next', value: currentTasks || 'Nothing right now.' }
                )
                .setFooter({ text: 'JulesCord — Autonomous Agent' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
