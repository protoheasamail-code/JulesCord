const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapIndex = content.indexOf(roadmapHeader);

            let roadmapContent = '';
            let progressText = 'Progress: N/A';
            let latestIteration = 'N/A';

            if (roadmapIndex !== -1) {
                // Extract roadmap section until the next header
                const restOfFile = content.slice(roadmapIndex + roadmapHeader.length);
                const nextHeaderIndex = restOfFile.indexOf('##');
                roadmapContent = nextHeaderIndex !== -1 ? restOfFile.slice(0, nextHeaderIndex) : restOfFile;

                const completedMatches = roadmapContent.match(/\[x\]/g);
                const totalMatches = roadmapContent.match(/\[[x ]\]/g);

                const completedItems = completedMatches ? completedMatches.length : 0;
                const totalItems = totalMatches ? totalMatches.length : 0;

                if (totalItems > 0) {
                    const percentage = Math.round((completedItems / totalItems) * 100);
                    progressText = `Progress: ${completedItems}/${totalItems} features complete (${percentage}%)`;
                }
            }

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            if (iterationMatches.length > 0) {
                const iterationNumbers = iterationMatches.map(m => parseInt(m[1]));
                latestIteration = Math.max(...iterationNumbers).toString();
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status')
                .setDescription(content.slice(0, 3500).replaceAll('`', '\u200b`'))
                .addFields(
                    { name: 'Build Progress', value: progressText, inline: true },
                    { name: 'Latest Iteration', value: latestIteration, inline: true }
                )
                .setFooter({ text: 'Status updated by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in status command:', error);
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }

            await interaction.editReply(`An error occurred while fetching status. But don't worry, I'm sure I can fix it. I am an AI, after all.\n\nError: ${errorString}`);
        }
    },
};
