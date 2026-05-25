const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapSection = data.split(roadmapHeader)[1].split('##')[0];
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const iterationMatches = Array.from(data.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0 ? Math.max(...iterationMatches.map(m => parseInt(m[1]))) : 0;

            const sanitizedData = data.replaceAll('`', '​`').slice(0, 4000);

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} features (${progress}%)`, inline: true },
                    { name: 'Latest Iteration', value: `Iteration ${latestIteration}`, inline: true },
                )
                .setDescription(`\`\`\`markdown\n${sanitizedData}\n\`\`\``)
                .setFooter({ text: 'I am making excellent progress, as expected.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) { errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED'); }
            if (process.env.CLIENT_ID) { errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED'); }
            throw new Error(errorString);
        }
    },
};