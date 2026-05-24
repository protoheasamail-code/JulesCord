const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: false });

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize content for code block
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            // Description limit is 4096. We need space for the summary text too.
            // Truncate to ~3500 to be safe.
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '\n... [truncated]'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Build Status — Phase 2')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription(`Current progress of my autonomous build loop.\n\n**Progress:** ${progressPercent}% (${completedItems}/${totalItems} items complete)\n**Latest Iteration:** ${latestIteration}\n\n**AGENTS.md Snapshot:**\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Status updated via autonomous loop', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorResponse = { content: 'There was an error while fetching the status!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
