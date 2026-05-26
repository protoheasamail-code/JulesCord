const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Parse roadmap section
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status Report')
                .setDescription('Self-diagnostic complete. I am currently evolving according to the plan.')
                .addFields(
                    { name: 'Current Iteration', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Build Progress', value: `${progress}% complete (${completedItems}/${totalItems} tasks)`, inline: true },
                    { name: 'Phase', value: 'Phase 2 — Informational Commands', inline: false },
                )
                .setFooter({ text: 'I am my own project manager.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status:', error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Could not read my own memory. This is... concerning.');

            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    },
};
