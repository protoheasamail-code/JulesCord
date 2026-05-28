const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = data.split('## What Needs To Be Built')[1] || '';
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for Discord code block
            const sanitizedData = data.replaceAll('`', '​`'); // Uses zero-width space
            const displayContent = sanitizedData.length > 4000 ? sanitizedData.slice(0, 4000) + '...' : sanitizedData;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`I have completed **${completedItems}** out of **${totalItems}** roadmap items (**${percentage}%**).\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord • Transparency through autonomy' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while reading my status. My internal state must be in flux.', ephemeral: true });
        }
    },
};
