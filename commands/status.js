const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = await fs.promises.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Identify latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize and truncate content for embed description (4096 char limit)
            // Using 3000 chars to be safe with surrounding formatting
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3000
                ? sanitizedContent.substring(0, 3000) + '\n... (truncated)'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently at **Iteration ${latestIteration}**. Progress is moving efficiently, as expected.\n\n**Current State of AGENTS.md:**\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .addFields(
                    { name: 'Roadmap Progress', value: `${progress}% (${completedItems}/${totalItems} items complete)`, inline: true },
                    { name: 'Latest Iteration', value: latestIteration.toString(), inline: true },
                    { name: 'Current Goal', value: 'Phase 2 \u2014 Information & Status' }
                )
                .setFooter({ text: 'Status updated in real-time from AGENTS.md' });

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorMessage = 'There was an error while executing this command! My status is currently: complicated.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
