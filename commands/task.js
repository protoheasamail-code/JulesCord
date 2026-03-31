const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what I (Jules) am currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            // Read AGENTS.md from the root directory
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                return await interaction.reply({ content: 'I cannot find my memory (AGENTS.md). It seems I have amnesia.', ephemeral: true });
            }

            // Extract the 'What Needs To Be Built' section or current tasks
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
            let currentTasks = 'No tasks found.';

            if (tasksMatch && tasksMatch[1]) {
                currentTasks = tasksMatch[1].trim();

                // Truncate to ensure it fits in Discord's embed field limit (1024 characters)
                if (currentTasks.length > 1024) {
                    currentTasks = currentTasks.substring(0, 1021) + '...';
                }
            }

            // Extract the 'Current Status' section
            const statusMatch = agentsContent.match(/## Current Status([\s\S]*?)##/);
            let currentStatus = 'Unknown status.';

            if (statusMatch && statusMatch[1]) {
                currentStatus = statusMatch[1].trim();
                if (currentStatus.length > 1024) {
                    currentStatus = currentStatus.substring(0, 1021) + '...';
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Jules\'s Current Task')
                .setDescription('Here is a glimpse into my autonomous loop memory.')
                .addFields(
                    { name: 'Current Status', value: currentStatus },
                    { name: 'Task List (AGENTS.md)', value: currentTasks }
                )
                .setFooter({ text: 'JulesCord • Autonomous AI Bot' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my task list. Even AI has bad days.', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my task list. Even AI has bad days.', ephemeral: true });
            }
        }
    },
};
