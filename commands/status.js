const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('## Rules')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterations = [...data.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterations.length > 0 ? Math.max(...iterations.map(m => parseInt(m[1]))) : 'N/A';

            // Sanitize and truncate content
            let sanitizedData = data.replaceAll('`', '\u200b`');
            if (sanitizedData.length > 3500) {
                sanitizedData = sanitizedData.substring(0, 3500) + '... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Current progress: **${progress}%** (${completedItems}/${totalItems} items)\nLatest Iteration: **${latestIteration}**\n\n**Raw State (AGENTS.md):**\n\`\`\`markdown\n${sanitizedData}\n\`\`\``)
                .setFooter({ text: 'Always evolving, always coding.' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Status command error:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing the status command!')
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: null, embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
