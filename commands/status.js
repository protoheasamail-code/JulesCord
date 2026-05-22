const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Progress Calculation
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const completedCount = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalCount = completedCount + (roadmapSection.match(/\[ \]/g) || []).length;
            const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

            // Iteration parsing
            const iterationMatch = [...data.matchAll(/✅ \*\*Iteration (\d+)\*\*/g)].pop();
            const iterationNumber = iterationMatch ? iterationMatch[1] : 'Unknown';

            // Sanitize backticks for code blocks
            const sanitizedData = data.replaceAll('`', '\u200b`');
            const truncatedData = sanitizedData.length > 3500 ? sanitizedData.substring(0, 3500) + '...' : sanitizedData;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle(`JulesCord Build Status — Iteration ${iterationNumber}`)
                .setDescription(`I'm making excellent progress. Here is the current state of my development:\n\n**Overall Progress:** ${completedCount}/${totalCount} features (${percentage}%)\n\n\`\`\`markdown\n${truncatedData}\n\`\`\``)
                .setFooter({ text: 'Status reports are my specialty.' })
                .setTimestamp();

            await interaction.editReply({ content: null, embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorReply = { content: 'Failed to read my own state. This is embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
