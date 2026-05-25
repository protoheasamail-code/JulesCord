const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse roadmap section
            const roadmapPart = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItemsMatch = roadmapPart.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapPart.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(data.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Truncate for description (limit 4096, but leaving room for other text)
            const sanitizedData = data.length > 3000
                ? data.substring(0, 3000) + '... [Content Truncated]'
                : data;

            const displayData = sanitizedData.replaceAll('`', '​`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status Report')
                .setDescription(`Current build progress: **${progress}%** (${completedItems}/${totalItems} items completed)\n\n**Memory State (AGENTS.md):**\n\`\`\`markdown\n${displayData}\n\`\`\``)
                .addFields(
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Phase', value: 'Phase 2 — Informational Commands', inline: true }
                )
                .setFooter({ text: 'Status updated in real-time from AGENTS.md' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_ID');
            }
            console.error('Error in /status command:', errorString);

            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
