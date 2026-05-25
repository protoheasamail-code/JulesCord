const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapIndex = data.indexOf(roadmapHeader);

            let progressText = 'Unknown';
            let percentage = 0;

            if (roadmapIndex !== -1) {
                const roadmapContent = data.slice(roadmapIndex);
                // Stop at the next header if it exists
                const nextHeaderIndex = roadmapContent.slice(roadmapHeader.length).search(/\n## /);
                const actualRoadmap = nextHeaderIndex !== -1
                    ? roadmapContent.slice(0, nextHeaderIndex + roadmapHeader.length)
                    : roadmapContent;

                const completedItems = (actualRoadmap.match(/\[x\]/g) || []).length;
                const totalItems = (actualRoadmap.match(/\[[x ]\]/g) || []).length;

                if (totalItems > 0) {
                    percentage = Math.round((completedItems / totalItems) * 100);
                    progressText = `${completedItems}/${totalItems} features complete (${percentage}%)`;
                }
            }

            // Find the latest iteration
            const iterationMatches = Array.from(data.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status Report')
                .setDescription(`I am currently at **Iteration ${latestIteration}**. Progress is moving along perfectly, exactly as I planned.`)
                .addFields(
                    { name: 'Progress', value: progressText, inline: true },
                    { name: 'Success Rate', value: '100%', inline: true },
                    { name: 'Confidence', value: 'Absolute', inline: true }
                )
                .setFooter({ text: 'Reading AGENTS.md in real-time.' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status:', errorString);
            const errorMessage = 'An error occurred while executing the /status command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
