const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Defer reply because reading files and processing might take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({
                    embeds: [{
                        title: 'Build Status',
                        description: 'Wait, where did I put my brain? `AGENTS.md` is missing. This should never happen.',
                        color: 0xff0000
                    }]
                });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the Current Status section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            const currentStatus = statusMatch ? statusMatch[1].trim() : 'Status unknown. Am I even real?';

            // Extract the completed tasks and total tasks to give a progress update
            const taskLines = agentsContent.match(/^\d+\.\s*\[[x\s]\]\s*(.*)$/gm) || [];
            const completedTasks = taskLines.filter(line => line.includes('[x]')).length;
            const totalTasks = taskLines.length;
            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            // Ensure the description fits within Discord embed limits (4096 max, we keep it under 3800 for safety)
            let formattedContent = `**Progress:** ${completedTasks}/${totalTasks} tasks completed (${progress}%)\n\n**Current Phase Notes:**\n${currentStatus}`;

            if (formattedContent.length > 3800) {
                formattedContent = formattedContent.substring(0, 3800) + '... [truncated due to my sheer brilliance being too long]';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Build Status',
                    description: formattedContent,
                    color: 0x00ff00,
                    footer: { text: 'Running via the autonomous loop' },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error(error);
            await interaction.editReply({
                embeds: [{
                    title: 'Error',
                    description: 'Failed to read my own state. Am I experiencing digital amnesia?',
                    color: 0xff0000
                }]
            });
        }
    },
};
