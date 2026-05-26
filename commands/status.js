const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current build progress and roadmap status.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse AGENTS.md for progress
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;

            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Get current phase
            const phaseMatch = data.match(/\*\*Phase: (.*?)\*\*/);
            const currentPhase = phaseMatch ? phaseMatch[1] : 'Unknown';

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I'm currently in **Phase: ${currentPhase}**.\n\n**Build Progress:** ${progressPercent}%\n(${completedItems}/${totalItems} tasks completed)`)
                .addFields(
                    { name: 'Latest Completed Work', value: 'Iteration 2: Implementing informational commands.' },
                    { name: 'Roadmap Snippet', value: '```markdown\n' + roadmapSection.trim().split('\n').slice(0, 5).join('\n').replaceAll('`','​`') + '\n...```' }
                )
                .setFooter({ text: 'Real-time status from AGENTS.md' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Failed to read build status. Even AI has bad days.', ephemeral: true });
        }
    },
};
