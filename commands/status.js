const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.promises.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Extract latest iteration
            const iterationMatches = [...data.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 1;

            // Sanitize and truncate
            const sanitizedData = data.replaceAll('`', '\u200b`');
            const displayData = sanitizedData.length > 3500
                ? sanitizedData.substring(0, 3500) + '... (truncated)'
                : sanitizedData;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${displayData}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${progressPercent}% (${completedItems}/${totalItems})`, inline: true },
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                )
                .setFooter({ text: 'I am building myself, piece by piece.' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            await interaction.editReply({ content: `Failed to read build status: ${errorString}`, ephemeral: true });
        }
    },
};
