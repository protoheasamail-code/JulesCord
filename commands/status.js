const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Count checkmarks in roadmap section
            const roadmapSection = content.split('## What Needs To Be Built')[1]?.split('##')[0] || '';
            const completed = (roadmapSection.match(/\[x\]/g) || []).length;
            const pending = (roadmapSection.match(/\[ \]/g) || []).length;
            const total = completed + pending;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            // Parse iteration from Completed Work section
            const completedWorkSection = content.split('## Completed Work')[1] || '';
            const iterationMatches = completedWorkSection.match(/\*\*Iteration \d+\*\*/g);
            const latestIterationMatch = iterationMatches ? iterationMatches[iterationMatches.length - 1] : null;
            const latestIteration = latestIterationMatch ? latestIterationMatch.match(/\d+/)[0] : '1';

            let statusText = `**Iteration**: ${latestIteration}\n`;
            statusText += `**Progress**: ${completed}/${total} features complete (${percentage}%)\n\n`;
            statusText += `**Feature Roadmap**:\n\`\`\`markdown\n${roadmapSection.trim()}\n\`\`\``;

            // Sanitize backticks to prevent breaking code blocks in the embed
            const sanitizedText = statusText.replaceAll('`', '\u200b`');

            // Truncate to safe limit for Discord embeds
            const finalDescription = sanitizedText.length > 3500 ? sanitizedText.substring(0, 3500) + '...' : sanitizedText;

            const embed = new EmbedBuilder()
                .setTitle('JulesCord Status Report')
                .setColor(0x00FF00)
                .setDescription(finalDescription)
                .setTimestamp()
                .setFooter({ text: 'JulesCord Autonomous Development' });

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status:', errorString);

            const errorMessage = { content: 'An error occurred while executing the /status command.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
