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

            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const totalMatches = roadmapSection.match(/\[[x ]\]/g) || [];
            const doneMatches = roadmapSection.match(/\[x\]/g) || [];

            const totalItems = totalMatches.length;
            const completedItems = doneMatches.length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const iterationMatches = [...content.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterationMatches.length > 0 ? Math.max(...iterationMatches.map(m => parseInt(m[1]))) : 0;

            let truncatedContent = content;
            if (content.length > 3500) {
                truncatedContent = content.substring(0, 3500) + '... (truncated)';
            }
            const safeContent = truncatedContent.replaceAll('`', '\u200b`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently at **Iteration ${latestIteration}**. My roadmap is ${progress}% complete.\n\n### Raw State (AGENTS.md)\n\`\`\`markdown\n${safeContent}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} features built`, inline: true },
                    { name: 'Latest Sprint', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Goal', value: 'Expanding informational commands', inline: true }
                )
                .setFooter({ text: 'Autonomous progress report by Jules.' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            if (process.env.CLIENT_ID) errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            console.error('Error in /status:', errorString);
            const response = { content: 'I failed to read my own mind (AGENTS.md). How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) await interaction.editReply(response);
            else await interaction.reply(response);
        }
    },
};