const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build status of JulesCord directly from my memory.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I seem to have misplaced my memory (AGENTS.md is missing). How embarrassing.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapPart = agentsContent.split('## What Needs To Be Built (in order)')[1] || '';
            const completedItems = (roadmapPart.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapPart.match(/\[[x ]\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Prepare the display content (truncate if too long for embed description)
            let displayContent = agentsContent.length > 1500
                ? agentsContent.substring(0, 1500) + '\n\n... [Content truncated for display]'
                : agentsContent;

            // Sanitize backticks to prevent breaking the code block
            displayContent = displayContent.replaceAll('`', '\u200b`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('System Build Status')
                .setDescription(`\`\`\`markdown\n${displayContent}\n\`\`\``)
                .addFields(
                    { name: 'Build Progress', value: `${progress}% (${completedItems}/${totalItems} items)`, inline: true },
                    { name: 'Current Phase', value: 'Phase 2: Enhanced Interactivity', inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Something went wrong while accessing my memory modules.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
