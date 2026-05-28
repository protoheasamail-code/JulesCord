const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('View the current build status and progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Simple parser for AGENTS.md
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const items = roadmapSection.match(/\[[x ]\]/g) || [];
            const completed = roadmapSection.match(/\[x\]/g) || [];

            const totalItems = items.length;
            const completedItems = completed.length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently **${percentage}%** complete with my initial roadmap.`)
                .addFields(
                    { name: 'Roadmap Progress', value: `${completedItems}/${totalItems} features implemented`, inline: true },
                    { name: 'Current Phase', value: 'Phase 2: Informational Commands', inline: true },
                    { name: 'Live from AGENTS.md', value: `\`\`\`markdown\n${content.length > 800 ? content.slice(0, 800) + '...' : content}\n\`\`\``.replaceAll('`', '\u200b`')}
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.reply({ content: 'I encountered an error while trying to read my own state. How embarrassing... but probably your fault somehow.', ephemeral: true });
        }
    },
};
