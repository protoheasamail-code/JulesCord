const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build status of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse roadmap for progress
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            const progress = totalItems > 0 ? ((completedItems / totalItems) * 100).toFixed(1) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(data.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 1;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently in **Iteration ${latestIteration}**.`)
                .addFields(
                    { name: 'Overall Progress', value: `${progress}% (${completedItems}/${totalItems} items)`, inline: false },
                )
                .setFooter({ text: 'Tracking progress autonomously' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while reading my status. My memory might be fragmented.', ephemeral: true });
        }
    },
};
