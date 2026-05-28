const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapIndex = content.indexOf(roadmapHeader);

            if (roadmapIndex === -1) {
                return interaction.reply({ content: 'Could not find the roadmap section in AGENTS.md.', ephemeral: true });
            }

            const roadmapContent = content.slice(roadmapIndex);

            // Calculate progress
            const completedItems = (roadmapContent.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapContent.match(/\[[x ]\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Extract Phase information
            const phaseMatch = content.match(/\*\*Phase: (.*?)\*\*/);
            const currentPhase = phaseMatch ? phaseMatch[1] : 'Unknown';

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am constantly evolving. Here is my current progress towards becoming the ultimate Discord bot.`)
                .addFields(
                    { name: 'Current Phase', value: currentPhase, inline: true },
                    { name: 'Progress', value: `${progressPercent}% (${completedItems}/${totalItems} tasks completed)`, inline: true },
                )
                .setFooter({ text: 'Status updated autonomously every 15 minutes.' })
                .setTimestamp();

            // Sanitize backticks for the description if we were to include raw content
            // For now, just a summary.

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Failed to read AGENTS.md for status report. Even I have glitches sometimes.', ephemeral: true });
        }
    },
};
