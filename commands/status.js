const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Displays the current build progress of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return interaction.reply({ content: 'I cannot find my memory (AGENTS.md). This is concerning.', ephemeral: true });
        }

        try {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize and truncate content for embed
            let displayContent = content.length > 3800 ? content.substring(0, 3800) + '...' : content;
            displayContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${displayContent}\n\`\`\``)
                .addFields(
                    { name: 'Overall Progress', value: `${completedItems}/${totalItems} features complete (${progressPercent}%)`, inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Status Error')
                .setDescription('Failed to read AGENTS.md. My logic must be too advanced for the file system.')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    },
};
