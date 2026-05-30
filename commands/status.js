const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply('Error: AGENTS.md not found. Am I losing my memory?');
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Extract the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapSection) {
                return await interaction.reply('Error: Could not find the roadmap in AGENTS.md.');
            }

            // Count completed and total items
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;

            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            await interaction.reply(`### JulesCord Build Status: ${percentage}%\nProgress: ${completedItems}/${totalItems} features complete.\n\nI'm moving fast, human. Try to keep up.`);
        } catch (error) {
            console.error(error);
            await interaction.reply('There was an error reading my status. Even I have bad days.');
        }
    },
};
