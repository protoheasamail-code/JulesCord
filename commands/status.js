const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build status of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('## Rules')[0].trim();

            if (!roadmapSection) {
                return await interaction.editReply('I could not find the roadmap in my memory. Have I been lobotomized?');
            }

            const completed = (roadmapSection.match(/\[x\]/g) || []).length;
            const total = (roadmapSection.match(/\[[ x]\]/g) || []).length;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const iterations = iterationMatches.map(m => parseInt(m[1]));
            const currentIteration = iterations.length > 0 ? Math.max(...iterations) : 1;

            const displayRoadmap = roadmapSection.length > 3000 ? roadmapSection.substring(0, 3000) + '...' : roadmapSection;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Currently at Iteration **${currentIteration}**. Progress: **${percentage}%** (${completed}/${total} features complete).\n\n\`\`\`markdown\n${displayRoadmap.replaceAll('`', '\u200b`')}\n\`\`\``)
                .setFooter({ text: 'Built autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error(errorString);
            await interaction.editReply({ content: 'I encountered an error while reading my memory. How embarrassing.', embeds: [] });
        }
    },
};