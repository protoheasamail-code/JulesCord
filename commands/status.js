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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapSection = content.split(roadmapHeader)[1] || '';
            const completedCount = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalCount = completedCount + (roadmapSection.match(/\[ \]/g) || []).length;
            const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

            // Sanitize and truncate content
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n... [Truncated]'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`**Progress: ${completedCount}/${totalCount} features (${progressPercent}%)**\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Real-time progress from AGENTS.md • Iteration 2' });

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error(`Error in /status: ${errorString}`);

            const errorReply = { content: 'Failed to read my own state. How embarrassing.', ephemeral: true };
            await interaction.editReply(errorReply);
        }
    },
};
