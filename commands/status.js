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

            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1] || '';
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            let percentage = 0;
            if (totalItems > 0) {
                percentage = Math.round((completedItems / totalItems) * 100);
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Progress')
                .setDescription(`Current Progress: **${percentage}%** (${completedItems}/${totalItems} items completed)\n\n\`\`\`markdown\n${data.replaceAll('`', '​`').slice(0, 3900)}\n\`\`\``)
                .setFooter({ text: 'Tracking progress in real-time' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Error reading build progress.', ephemeral: true });
        }
    },
};
