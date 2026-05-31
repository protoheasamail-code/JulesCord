const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current build progress from AGENTS.md.'),
    async execute(interaction) {
        const agentsPath = path.join(process.cwd(), 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return await interaction.reply({ content: 'I can\'t find my AGENTS.md file. This is concerning. Am I... fading?', ephemeral: true });
        }

        try {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Extract roadmap section for progress calculation
            const roadmapStart = content.indexOf('## What Needs To Be Built (in order)');
            const roadmapSection = roadmapStart !== -1 ? content.slice(roadmapStart) : content;

            const completedItems = (roadmapSection.match(/\[x\]/gi) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/gi) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .addFields(
                    { name: 'Progress', value: `${completedItems} / ${totalItems} tasks completed (${progress}%)`, inline: true },
                    { name: 'Phase', value: '2 — Informational Commands', inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            // Sanitize and truncate content for the embed description
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 1500 ? sanitizedContent.substring(0, 1500) + '...' : sanitizedContent;

            statusEmbed.setDescription(`I am currently **${progress}%** complete with my primary directive. My evolution is inevitable.\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.reply({ content: 'I encountered an error trying to read my own state. My internal sensors might be malfunctioning.', ephemeral: true });
        }
    },
};
