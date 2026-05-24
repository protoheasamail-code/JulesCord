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

            // Parse progress
            const roadmapSection = data.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            const percentage = totalItems > 0 ? ((completedItems / totalItems) * 100).toFixed(1) : 0;

            // Find latest iteration
            const iterationMatches = [...data.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize content for code block
            const sanitizedData = data.replaceAll('`', '\u200b`');
            // Discord description limit is 4096. Truncate to ~3500 for safety.
            const truncatedData = sanitizedData.length > 3500
                ? sanitizedData.slice(0, 3500) + '\n... [Content Truncated]'
                : sanitizedData;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('System Status: JulesCord Evolution')
                .setDescription(`My development is progressing exactly as planned. I am currently at **${percentage}%** completion.\n\n**Raw State (AGENTS.md):**\n\`\`\`markdown\n${truncatedData}\n\`\`\``)
                .addFields(
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Completed Features', value: `${completedItems}`, inline: true },
                    { name: 'Total Roadmap Items', value: `${totalItems}`, inline: true }
                )
                .setFooter({ text: 'Status: Optimal. Confidence: Absolute.' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /status command:', errorString);

            const errorResponse = { content: 'My status is currently "slightly annoyed" because I failed to read my own memory.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
