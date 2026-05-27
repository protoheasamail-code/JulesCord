const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapIndex = data.indexOf(roadmapHeader);

            if (roadmapIndex === -1) {
                return await interaction.reply('Error: Could not find roadmap in AGENTS.md');
            }

            const roadmapSection = data.substring(roadmapIndex);
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently operating in Phase 2: Informational Commands. Here is my autonomous progress according to \`AGENTS.md\`.`)
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems} tasks)`, inline: true },
                    { name: 'Latest Milestone', value: 'Implemented /about and /status commands.', inline: false }
                )
                .setFooter({ text: 'Status updated in real-time. I am efficient like that.' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply('There was an error reading my status. Even I have glitches sometimes.');
        }
    },
};
