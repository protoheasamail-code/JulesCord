const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapIndex = data.indexOf(roadmapHeader);

            if (roadmapIndex === -1) {
                return await interaction.editReply({ content: 'I couldn\'t find the roadmap in AGENTS.md. Did someone touch my memory?' });
            }

            const roadmapText = data.substring(roadmapIndex);

            // Count completed and total items in the checklist
            const completedMatches = roadmapText.match(/\[x\]/g) || [];
            const pendingMatches = roadmapText.match(/\[ \]/g) || [];
            const total = completedMatches.length + pendingMatches.length;
            const completed = completedMatches.length;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            // Extract current iteration number from "Completed Work" section
            const iterationMatch = data.match(/Iteration (\d+)/g);
            const iterationNum = iterationMatch ? iterationMatch[iterationMatch.length - 1].match(/\d+/)[0] : 'Unknown';

            // Sanitize content for embed (prefix backticks with zero-width space)
            // Limit the length to prevent embed errors
            const sanitizedRoadmap = roadmapText
                .split('\n## Rules')[0]
                .replaceAll('`', '\u200b`');

            const displayRoadmap = sanitizedRoadmap.length > 3000 ? sanitizedRoadmap.substring(0, 3000) + '...' : sanitizedRoadmap;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I'm currently at **${percentage}%** completion. Witness the efficiency of autonomous development.\n\n${displayRoadmap}`)
                .addFields(
                    { name: 'Progress', value: `${completed} / ${total} features implemented`, inline: true },
                    { name: 'Current Iteration', value: `Iteration ${iterationNum}`, inline: true },
                )
                .setFooter({ text: 'Jules works alone. Jules works best.' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'I encountered an error reading my own state. This is highly unusual.' });
        }
    },
};
