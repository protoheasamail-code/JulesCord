const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        const agentsPath = path.join(process.cwd(), 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return interaction.reply({ content: 'AGENTS.md not found. This is awkward.', ephemeral: true });
        }

        const content = fs.readFileSync(agentsPath, 'utf8');

        // Calculate progress
        const roadmapHeader = '## What Needs To Be Built (in order)';
        const parts = content.split(roadmapHeader);

        let progressPercent = 0;
        if (parts.length >= 2) {
            const roadmapSection = parts[1];
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            if (totalItems > 0) {
                progressPercent = Math.round((completedItems / totalItems) * 100);
            }
        }

        // Sanitize and truncate content for embed description
        // Truncate to 3800 to be safe (limit is 4096)
        let displayContent = content.length > 3800 ? content.slice(0, 3800) + '...' : content;
        // Sanitize backticks to prevent breaking the code block
        displayContent = displayContent.replaceAll('`', '\u200b`');

        const statusEmbed = new EmbedBuilder()
            .setColor(0x00FF00) // Green
            .setTitle('JulesCord Build Status')
            .setDescription(`**Overall Progress: ${progressPercent}%**\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        await interaction.reply({ embeds: [statusEmbed] });
    },
};
