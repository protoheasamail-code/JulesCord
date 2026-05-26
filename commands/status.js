const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Parse progress from the roadmap
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for Discord embed (max 4096 chars in description)
            // Replace backticks to avoid breaking code blocks
            const sanitizedData = data.replaceAll('`', '​`');
            const truncatedData = sanitizedData.length > 3000
                ? sanitizedData.substring(0, 3000) + '\n\n... (content truncated)'
                : sanitizedData;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`**Overall Progress: ${progress}% (${completedItems}/${totalItems} items completed)**\n\n\`\`\`markdown\n${truncatedData}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'Real-time state from AGENTS.md', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Failed to read AGENTS.md. Even an AI has the occasional disk I/O error.', ephemeral: true });
        }
    },
};
