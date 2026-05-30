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

        // Split at roadmap section
        const roadmapHeader = '## What Needs To Be Built (in order)';
        const parts = content.split(roadmapHeader);

        if (parts.length < 2) {
            return await interaction.reply({ content: 'I found AGENTS.md, but I can\'t find the roadmap section! My memory might be corrupted.', ephemeral: true });
        }

        const roadmapSection = parts[1];

        // Regex for progress
        const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
        const completedItemsMatch = roadmapSection.match(/\[x\]/g);

        const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
        const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
        const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

        // Sanitize backticks for code block display
        const sanitizedContent = content.replaceAll('`', '\u200b`').slice(0, 3800);

        const statusEmbed = new EmbedBuilder()
            .setColor(0x00FF00) // Green
            .setTitle('System Status: JulesCord Build Progress')
            .setDescription(`\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
            .addFields(
                { name: 'Progress', value: `${completedItems}/${totalItems} items completed (${progressPercent}%)`, inline: true },
                { name: 'Phase', value: 'Phase 2 — Informational Commands', inline: true }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [statusEmbed] });
    },
};
