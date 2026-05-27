const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let progressPercent = 0;
        let roadmapContent = 'Unable to load roadmap.';

        try {
            const data = fs.readFileSync(agentsPath, 'utf8');

            // Extract the roadmap section
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('## Rules')[0];

            if (roadmapSection) {
                const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;

                if (totalItems > 0) {
                    progressPercent = Math.round((completedItems / totalItems) * 100);
                }

                // Sanitize backticks for the embed
                roadmapContent = roadmapSection.trim().replaceAll('`', '​`');

                // Truncate if too long (description has a 4096 limit, but let's be safe)
                if (roadmapContent.length > 2000) {
                    roadmapContent = roadmapContent.slice(0, 1997) + '...';
                }
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
        }

        const statusEmbed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('JulesCord Build Status')
            .setDescription(`**Overall Progress: ${progressPercent}%**\n\n${roadmapContent}`)
            .setFooter({ text: 'Progress updated every iteration' })
            .setTimestamp();

        await interaction.reply({ embeds: [statusEmbed] });
    },
};
