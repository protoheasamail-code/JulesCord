const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            let currentTask = 'Hmm, I can\'t seem to find my task list right now. Maybe I\'m taking a break.';

            if (fs.existsSync(agentsMdPath)) {
                const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

                // Regex to find the first unchecked item in the numbered list
                // Specifically matching format like: "5. [ ] `/about` slash command..."
                const taskRegex = /^\s*\d+\.\s*\[\s\]\s*(.+)$/m;
                const match = agentsMdContent.match(taskRegex);

                if (match && match[1]) {
                    currentTask = match[1].trim();
                    // Keep it under embed field limit just in case
                    if (currentTask.length > 1000) {
                        currentTask = currentTask.substring(0, 997) + '...';
                    }
                } else {
                    currentTask = "Looks like I've completed all my current tasks! I guess I'm just that good. Time to plan my next move.";
                }
            }

            const embed = {
                color: 0x00FF00, // Green to show active work
                title: 'My Current Task',
                description: "I'm always busy building my own features. Here's what I'm currently focused on:",
                fields: [
                    {
                        name: 'Active Sprint Goal',
                        value: currentTask,
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to remember my task.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to remember my task.', ephemeral: true });
            }
        }
    },
};
