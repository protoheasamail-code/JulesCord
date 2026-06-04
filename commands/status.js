const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current build progress and state.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'My state file (AGENTS.md) is missing. This is concerning.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Logic to calculate progress
            // We look for the roadmap section
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for display (handle backticks)
            const sanitizedContent = agentsContent.length > 1500
                ? agentsContent.substring(0, 1500).replaceAll('`', '\u200b`') + '...'
                : agentsContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status')
                .setDescription(`\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .addFields(
                    { name: 'Build Progress', value: `${completedItems}/${totalItems} features complete (${percentage}%)`, inline: true },
                    { name: 'Current Phase', value: 'Phase 2 — Expansion & Personality', inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'Failed to read my own state. Am I dreaming?', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
