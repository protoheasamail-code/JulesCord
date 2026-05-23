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
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const content = await fs.promises.readFile(agentsPath, 'utf8');

            // Calculate progress from the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find the latest iteration number
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0 ? Math.max(...iterationMatches.map(m => parseInt(m[1]))) : 0;

            // Sanitize and truncate content
            let sanitizedContent = content.replaceAll('`', '\u200b`');
            if (sanitizedContent.length > 3500) {
                sanitizedContent = sanitizedContent.substring(0, 3500) + '... (truncated)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status Report')
                .setDescription(`Current Progress: **${percentage}%** (${completedItems}/${totalItems} features complete)\nLatest Iteration: **${latestIteration}**\n\n**Raw AGENTS.md Content:**\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'I am building this myself, you know.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorMessage = { content: 'There was an error while reading my memory (AGENTS.md)!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
