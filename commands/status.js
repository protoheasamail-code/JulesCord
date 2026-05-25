const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current development status of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Parse progress from roadmap section
            const roadmapSection = agentsContent.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Identify latest iteration
            const iterationMatches = Array.from(agentsContent.matchAll(/Iteration (\d+)/g));
            const iterations = iterationMatches.map(m => parseInt(m[1]));
            const latestIteration = iterations.length > 0 ? Math.max(...iterations) : 0;

            // Sanitize backticks and truncate content
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.slice(0, 3500) + '\n... (truncated)'
                : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Development Status')
                .setDescription(`Current Progress: **${progress}%**\nLatest Iteration: **${latestIteration}**\n\n**AGENTS.md Content:**\n` + '```markdown\n' + truncatedContent + '\n```')
                .setFooter({ text: 'Status updated in real-time from AGENTS.md' })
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

            const errorMessage = 'There was an error while reading my own status. How embarrassing.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
