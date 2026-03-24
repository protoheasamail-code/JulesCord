const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFile)) {
                return await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has it been initialized yet?' });
            }

            const agentsContent = fs.readFileSync(agentsFile, 'utf8');

            // Parse what needs to be built
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(?=## Rules|## Completed Work|$)/);

            let completedTasks = 0;
            let totalTasks = 0;
            let nextTasks = [];
            let recentlyCompleted = [];

            if (todoMatch && todoMatch[1]) {
                const listItems = todoMatch[1].split('\n').filter(line => line.trim().match(/^\d+\.\s+\[/));
                totalTasks = listItems.length;

                for (const item of listItems) {
                    const isCompleted = item.includes('[x]') || item.includes('[X]');
                    const taskDescription = item.replace(/^\d+\.\s+\[[ xX]\]\s*/, '').trim();

                    if (isCompleted) {
                        completedTasks++;
                        recentlyCompleted.push(taskDescription);
                    } else {
                        nextTasks.push(taskDescription);
                    }
                }
            }

            // Limit to a few recent/next to not blow up embed limits
            const recentDisplay = recentlyCompleted.slice(-3).map(t => `✅ ${t}`).join('\n') || 'None recently.';
            const nextDisplay = nextTasks.slice(0, 3).map(t => `⏳ ${t}`).join('\n') || 'All caught up!';

            const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            let progressBar = '';
            const barLength = 20;
            const filledLength = Math.round((barLength * progressPercentage) / 100);
            for(let i = 0; i < barLength; i++) {
                progressBar += i < filledLength ? '█' : '░';
            }

            const embed = {
                color: 0x34A853, // Google Green
                title: 'JulesCord Build Status',
                description: `I am currently reading from my state file (\`AGENTS.md\`).\n\n**Overall Progress:** ${completedTasks}/${totalTasks} Tasks (${progressPercentage}%)\n\`${progressBar}\``,
                fields: [
                    {
                        name: 'Recently Completed',
                        value: recentDisplay,
                        inline: false
                    },
                    {
                        name: 'Next Up',
                        value: nextDisplay,
                        inline: false
                    }
                ],
                footer: {
                    text: 'JulesCord • Autonomous AI Agent'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            const errorMessage = 'There was an error while executing the status command. My internal logic might be tangled.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
