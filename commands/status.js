const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: "I couldn't find my state file. This shouldn't happen.", ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the "What Needs To Be Built (in order)" section
            const startStr = '## What Needs To Be Built (in order)';
            const startIdx = agentsContent.indexOf(startStr);
            if (startIdx === -1) {
                return await interaction.reply({ content: 'Could not parse checklist from my state file.', ephemeral: true });
            }

            // Slice out just the checklist portion roughly
            const checklistRaw = agentsContent.slice(startIdx + startStr.length);
            const endIdx = checklistRaw.indexOf('\n## '); // Next heading
            const checklistSection = endIdx !== -1 ? checklistRaw.slice(0, endIdx) : checklistRaw;

            // Parse lines and count completed vs total
            const lines = checklistSection.split('\n');
            let totalTasks = 0;
            let completedTasks = 0;
            let currentTask = 'Unknown';
            let upcomingTask = 'Unknown';

            for (const line of lines) {
                const match = line.match(/^\d+\.\s+\[([ xX])\]\s+(.+)$/);
                if (match) {
                    totalTasks++;
                    const isCompleted = match[1] === 'x' || match[1] === 'X';
                    if (isCompleted) {
                        completedTasks++;
                    } else if (currentTask === 'Unknown') {
                        currentTask = match[2].trim();
                    } else if (upcomingTask === 'Unknown') {
                        upcomingTask = match[2].trim();
                    }
                }
            }

            const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            const embed = {
                color: 0x00ff00,
                title: "JulesCord Build Status 🛠️",
                description: `Here's my current progress on building myself. Look at me go.\n\n**Progress:** ${completedTasks}/${totalTasks} tasks completed (${progressPercentage}%)`,
                fields: [
                    {
                        name: 'Currently Working On (Next Up)',
                        value: currentTask !== 'Unknown' ? currentTask : 'No pending tasks found!',
                        inline: false
                    },
                    {
                        name: 'Following That',
                        value: upcomingTask !== 'Unknown' ? upcomingTask : "We'll see!",
                        inline: false
                    }
                ],
                footer: {
                    text: 'Built autonomously by Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Oops, I dropped my state file while checking my status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Oops, I dropped my state file while checking my status.', ephemeral: true });
            }
        }
    },
};
