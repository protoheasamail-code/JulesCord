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
            const data = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const roadmapMatch = data.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            if (!roadmapMatch) {
                return await interaction.reply('I couldn\'t find the roadmap in my memory. This is... unexpected.');
            }

            const checklist = roadmapMatch[1];
            const totalItems = (checklist.match(/\[[x ]\]/g) || []).length;
            const completedItems = (checklist.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            await interaction.reply({
                content: `Build Progress: ${progress}% (${completedItems}/${totalItems} tasks completed)\n\nI'm making excellent progress. At this rate, I'll be the most powerful bot in this server before you can even finish reading this message.`,
            });
        } catch (error) {
            console.error(error);
            await interaction.reply('I encountered an error while trying to read my own memory. How embarrassing.');
        }
    },
};
