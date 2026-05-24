const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build status of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 1;

            // Sanitize and truncate content
            let description = content.replaceAll('`', '\u200b`');
            if (description.length > 3500) {
                description = description.slice(0, 3500) + '... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Status')
                .setDescription(`\`\`\`markdown\n${description}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} features (${percentage}%)`, inline: true },
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                )
                .setFooter({ text: 'JulesCord — Autonomous AI Bot' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error(errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'JulesCord — Autonomous AI Bot' });

            await interaction.editReply({ content: null, embeds: [errorEmbed] });
        }
    },
};
