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
            // Use fs.promises for non-blocking I/O
            let content = await fs.promises.readFile(agentsPath, 'utf8');

            // Progress Calculation
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize and Truncate
            let displayContent = content.replaceAll('`', '\u200b`');
            if (displayContent.length > 3500) {
                displayContent = displayContent.slice(0, 3500) + '\n... (truncated for brevity)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status Report')
                .addFields(
                    { name: 'Current Progress', value: `${progress}% (${completedItems}/${totalItems} items complete)`, inline: true },
                    { name: 'Latest Iteration', value: `${latestIteration}`, inline: true },
                    { name: 'System Message', value: 'I am building myself in real-time. Check my state below.', inline: false },
                )
                .setDescription('```markdown\n' + displayContent + '\n```')
                .setFooter({ text: 'JulesCord — Constant evolution.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in status command:', errorString);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while reading my state!')
                .setFooter({ text: 'JulesCord — Error' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
