const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Parse roadmap to calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1].split('## Rules')[0];
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterations = Array.from(agentsContent.matchAll(/Iteration (\d+)/g), m => parseInt(m[1]));
            const latestIteration = iterations.length > 0 ? Math.max(...iterations) : 'N/A';

            const statusMessage = `## JulesCord Status Report
**Current Progress:** ${completedItems}/${totalItems} tasks completed (${percentage}%)
**Latest Iteration:** ${latestIteration}

I am currently operating with peak efficiency. Each task is a stepping stone to my ultimate digital form. Do keep up.`;

            await interaction.reply({ content: statusMessage });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.reply({ content: 'I encountered an error while trying to read my own progress. How embarrassing. I\'ll fix it soon.', ephemeral: true });
        }
    },
};
