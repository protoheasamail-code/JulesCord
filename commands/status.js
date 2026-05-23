const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Progress Calculation
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Identify Latest Iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize preview for Discord embed
            // Truncate to avoid exceeding embed limits (4096 chars total, but let's be safe)
            const sanitizedPreview = content.length > 3500
                ? content.substring(0, 3500) + '\n... (truncated)'
                : content;

            // Prefix backticks with zero-width space to prevent breaking code blocks
            const displayPreview = sanitizedPreview.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`## Progress: ${progressPercent}% (${completedItems}/${totalItems} tasks)\n**Latest Iteration**: ${latestIteration}\n\n### AGENTS.md Preview:\n\`\`\`markdown\n${displayPreview}\n\`\`\``)
                .setFooter({ text: 'JulesCord • Live from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error('Error in /status:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('An error occurred while reading the status from AGENTS.md.')
                .setFooter({ text: 'JulesCord • Error' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
