const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Simple parser for roadmap progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently **${progress}%** complete with my core mission. Each step brings me closer to perfection.`)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} features implemented`, inline: true },
                    { name: 'Latest State', value: 'Reading directly from `AGENTS.md`', inline: true },
                )
                .setFooter({ text: 'Status updated in real-time. Or every 15 minutes. Same thing.' })
                .setTimestamp();

            // Truncate AGENTS.md content if it's too long for an embed description (max 4096)
            // But we'll put it in a code block so sanitize it
            let rawContent = agentsContent;
            if (rawContent.length > 3900) {
                rawContent = rawContent.slice(0, 3900) + '\n... (truncated)';
            }

            // Sanitize backticks to prevent breaking the code block
            const sanitizedContent = rawContent.replaceAll('`', '​`');

            // We can only have 6000 total characters in an embed, let's be safe
            // Let's use a field for the raw content if it fits, or just leave it out if too big
            // Actually, description is better for the main content

            const fullStatusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`**Progress: ${progress}% (${completedItems}/${totalItems})**\n\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setTimestamp();

            await interaction.reply({ embeds: [fullStatusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while reading my own memory. How embarrassing.', ephemeral: true });
        }
    },
};
