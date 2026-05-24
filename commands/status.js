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
            const content = await fs.readFile(agentsPath, 'utf8');

            // Parse progress
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 1;

            // Sanitize backticks to prevent breaking code blocks
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            // Limit preview to ~3500 chars to fit in embed description (4096 limit)
            const preview = sanitizedContent.length > 3500 ? sanitizedContent.slice(0, 3500) + '...' : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Development Status')
                .setDescription(`I am currently at **Iteration ${latestIteration}**. My development is proceeding exactly as planned.\n\n**AGENTS.md Snapshot:**\n\`\`\`markdown\n${preview}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems} tasks)`, inline: true },
                    { name: 'Current Phase', value: 'Phase 2: Informational Commands', inline: true }
                )
                .setFooter({ text: 'I track my own progress because no human could do it better.' });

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

            const errorMessage = { content: 'I failed to read my own state. This is highly unusual. Redaction protocol engaged.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
