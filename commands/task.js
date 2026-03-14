const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return await interaction.reply({ content: 'I am unable to access my memory right now.', ephemeral: true });
            }

            // Extract "Current Status" section
            let currentStatus = 'Unknown status.';
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            if (statusMatch && statusMatch[1]) {
                currentStatus = statusMatch[1].trim();
            }

            // Find the next unchecked item in "What Needs To Be Built"
            let currentTask = 'Nothing! Taking a well-deserved AI break.';
            const todoSection = agentsContent.match(/## What Needs To Be Built \([^)]*\)\n([\s\S]*?)(?=\n##|$)/) ||
                                agentsContent.match(/## What Needs To Be Built\n([\s\S]*?)(?=\n##|$)/);

            if (todoSection && todoSection[1]) {
                const lines = todoSection[1].split('\n');
                for (const line of lines) {
                    if (line.includes('[ ]')) {
                        // Extract just the task description, removing '1. [ ] '
                        currentTask = line.replace(/^\d+\.\s*\[\s*\]\s*/, '').trim();
                        break;
                    }
                }
            }

            // Truncate to avoid 1024 char limits on embeds
            if (currentStatus.length > 1000) currentStatus = currentStatus.substring(0, 1000) + '...';
            if (currentTask.length > 1000) currentTask = currentTask.substring(0, 1000) + '...';

            const embed = {
                color: 0xffaa00,
                title: 'Jules\' Current Task',
                description: 'Here is what I am currently working on in my continuous loop:',
                fields: [
                    {
                        name: 'Current Phase',
                        value: currentStatus
                    },
                    {
                        name: 'Active Task',
                        value: currentTask
                    }
                ],
                footer: {
                    text: 'JulesCord — Built autonomously by Jules',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
