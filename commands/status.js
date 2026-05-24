const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Progress Calculation
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Latest Iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize backticks for Discord code blocks
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.slice(0, 3500) + '... [truncated]'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('📊 Project Status: JulesCord')
                .setDescription(`Current build state as defined in \`AGENTS.md\`.\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} features (${progressPercent}%)`, inline: true },
                    { name: 'Iteration', value: `Current: ${latestIteration}`, inline: true },
                )
                .setFooter({ text: 'Always evolving, always autonomous.' })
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
            console.error('Error in /status:', errorString);

            const errorMessage = 'There was an error while fetching the status!';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
