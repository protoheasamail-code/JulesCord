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

            // Progress calculation
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently at **${progress}%** completion. Here is my current state (AGENTS.md):\n\n\`\`\`markdown\n${content.replaceAll('`', '\u200b`').slice(0, 3500)}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} roadmap items completed`, inline: true },
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true }
                )
                .setTimestamp()
                .setFooter({ text: 'Jules is watching its own progress' });

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /status:', errorString);

            const errorResponse = { content: 'There was an error while reading my memory!' };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
