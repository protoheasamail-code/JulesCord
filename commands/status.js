const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply({ ephemeral: false });

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Parse progress from the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find the latest iteration number
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 0;

            // Sanitize content for Discord embed (prefix backticks with zero-width space)
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500
                ? sanitizedContent.substring(0, 3500) + '...'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setTitle('JulesCord Development Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setColor(0x00FF00) // Green as per memory for /status
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems} items completed)`, inline: true },
                    { name: 'Current Iteration', value: `${latestIteration}`, inline: true }
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage, embeds: [] });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
