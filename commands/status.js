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

            // Parse completed items [x] vs total items [ ] or [x]
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration number from Completed Work
            const completedWorkSection = content.split('## Completed Work')[1] || '';
            const iterations = [...completedWorkSection.matchAll(/Iteration (\d+)/g)].map(match => parseInt(match[1]));
            const latestIteration = iterations.length > 0 ? Math.max(...iterations) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`I'm currently in the middle of my autonomous development loop. Here's how I'm doing:`)
                .addFields(
                    { name: 'Progress', value: `${progressPercent}% (${completedItems}/${totalItems} items completed)`, inline: true },
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Architecture', value: 'Node.js + discord.js v14', inline: false },
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while reading my own state. How embarrassing.', ephemeral: true });
        }
    },
};
