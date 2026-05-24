const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Parse progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 0;

            // Sanitize and truncate content
            let displayContent = content.replaceAll('`', '\u200b`');
            if (displayContent.length > 3500) {
                displayContent = displayContent.slice(0, 3500) + '\n... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${displayContent}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems})`, inline: true },
                    { name: 'Iteration', value: latestIteration.toString(), inline: true },
                    { name: 'Phase', value: '2', inline: true },
                )
                .setFooter({ text: 'Status updated in real-time' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Status Command Error:', errorString);

            const errorResponse = 'There was an error while executing the status command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorResponse, ephemeral: true });
            } else {
                await interaction.reply({ content: errorResponse, ephemeral: true });
            }
        }
    },
};
