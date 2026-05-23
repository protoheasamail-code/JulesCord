const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1]?.split('## Rules')[0] || '';
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterations = [...agentsContent.matchAll(/Iteration (\d+)/g)];
            const latestIteration = iterations.length > 0 ? Math.max(...iterations.map(i => parseInt(i[1]))) : 0;

            // Sanitize content for embed
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500 ? sanitizedContent.substring(0, 3500) + '...' : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`Current Progress: **${progressPercent}%** (${completedItems}/${totalItems} tasks complete)\nLatest Iteration: **${latestIteration}**\n\n**AGENTS.md Content:**\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Always building, always improving.' })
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

            const errorReply = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
