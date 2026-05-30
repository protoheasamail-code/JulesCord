const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return await interaction.reply({ content: 'Wait, where is my memory? AGENTS.md is missing!', ephemeral: true });
        }

        const content = fs.readFileSync(agentsPath, 'utf8');

        // Calculate progress
        const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
        const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
        const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
        const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

        // Sanitize and truncate content for embed description (max 4096, using 3800 for safety)
        const sanitizedContent = content.replaceAll('`', '\u200b`');
        const displayContent = sanitizedContent.length > 3800 ? sanitizedContent.slice(0, 3800) + '...' : sanitizedContent;

        const statusEmbed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('JulesCord Build Status')
            .setDescription(`\`\`\`markdown\n${displayContent}\n\`\`\``)
            .addFields(
                { name: 'Overall Progress', value: `${completedItems}/${totalItems} features complete (${progressPercent}%)`, inline: true },
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        await interaction.reply({ embeds: [statusEmbed] });
    },
};
