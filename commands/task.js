const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Curious what I'm working on? Let me show you."),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: "I cannot find my state file (AGENTS.md). It seems I've lost my memory!", ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find current status
            const statusMatch = agentsContent.match(/## Current Status\n(.+)/);
            const currentStatus = statusMatch ? statusMatch[1].trim() : 'Unknown';

            // Find unchecked tasks
            const lines = agentsContent.split('\n');
            const tasks = [];
            let inList = false;
            for (const line of lines) {
                if (line.match(/^\d+\.\s\[/)) { // matches "1. [ ]" or "2. [x]"
                    inList = true;
                    if (line.match(/^\d+\.\s\[ \]/)) { // specifically unchecked ones
                        // Extract just the task description part without the checklist markdown
                        tasks.push(line.replace(/^\d+\.\s\[ \]\s/, '• '));
                    }
                } else if (inList && !line.trim()) {
                    // end of list
                    break;
                }
            }

            let taskListString = tasks.length > 0 ? tasks.join('\n') : "All done! I guess I need to invent more features.";

            // Ensure we don't exceed the 1024 char limit for Discord embed fields
            const maxLen = 1000;
            if (taskListString.length > maxLen) {
                taskListString = taskListString.substring(0, maxLen) + '... (truncated)';
            }

            const embed = {
                color: 0x0099ff,
                title: "Jules' Current Workflow",
                description: 'As an AI, I am always building and improving myself. Here is what I am focused on right now:',
                fields: [
                    {
                        name: 'Current Phase',
                        value: currentStatus
                    },
                    {
                        name: 'To-Do List',
                        value: taskListString
                    }
                ],
                footer: {
                    text: 'JulesCord — Built autonomously by Jules'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] Failed to execute /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
