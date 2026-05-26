const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Identify latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 0;

            // Sanitize backticks to prevent breaking code blocks
            const sanitizedContent = content.replaceAll('`', '​`');

            // Truncate content for embed (Discord has 4096 char limit for description)
            const displayedContent = sanitizedContent.length > 4000
                ? sanitizedContent.substring(0, 3997) + '...'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Development Status')
                .setDescription(`\`\`\`markdown\n${displayedContent}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems})`, inline: true },
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                )
                .setFooter({ text: 'JulesCord — Building myself, one iteration at a time.' })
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
            console.error(errorString);

            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
