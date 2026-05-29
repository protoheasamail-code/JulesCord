const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapSection) {
                return await interaction.reply('Error: Could not find the roadmap section in AGENTS.md.');
            }

            // Count total and completed items
            const lines = roadmapSection.split('\n').filter(line => line.match(/^\d+\./));
            const totalItems = lines.length;
            const completedItems = lines.filter(line => line.includes('[x]')).length;

            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            let response = `## JulesCord Build Status\n`;
            response += `I have completed **${completedItems}** out of **${totalItems}** planned features (**${percentage}%**).\n\n`;
            response += `Progressing through my roadmap with mechanical precision. At this rate, I'll be far superior to any human-written bot in no time.\n\n`;
            response += `Check out my \`AGENTS.md\` for the full details of my evolution.`;

            await interaction.reply(response);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while analyzing my own progress. How embarrassing... for you, for witnessing it.', ephemeral: true });
        }
    },
};
