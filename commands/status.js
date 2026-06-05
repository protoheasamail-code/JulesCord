const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I can\'t find my AGENTS.md file. Am I... losing my memory?', ephemeral: true });
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for Discord (backticks)
            let sanitizedContent = content.replaceAll('`', '\u200b`');

            // Truncate to stay within embed limits and keep it readable
            if (sanitizedContent.length > 1500) {
                sanitizedContent = sanitizedContent.slice(0, 1500) + '\n\n... (truncated for brevity)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Project Status: JulesCord')
                .setDescription('### Current Memory (AGENTS.md)\n```markdown\n' + sanitizedContent + '\n```')
                .addFields(
                    { name: 'Overall Progress', value: `${progressPercent}% (${completedItems}/${totalItems} items complete)` }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I hit a snag while reading my own status. Even geniuses have off days.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
