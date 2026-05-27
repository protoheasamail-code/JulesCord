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
            const content = await fs.readFile(agentsPath, 'utf8');

            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1].split('## Rules')[0];
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently **${progress}%** complete with my initial roadmap.\n\n\`\`\`markdown\n${roadmapSection.trim().replaceAll('`','\u200B`').slice(0, 3500)}\n\`\`\``)
                .setFooter({ text: `Progress: ${completedItems}/${totalItems} items complete.` });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error trying to read my own blueprints. How embarrassing.', ephemeral: true });
        }
    },
};
