const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Find the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';

            // Count total and completed items
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`My development is progressing exactly as planned. I am ${percentage}% complete.`)
                .addFields(
                    { name: 'Progress', value: `${completedItems} / ${totalItems} features built`, inline: true },
                    { name: 'Completion', value: `${percentage}%`, inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.reply({ content: 'I encountered an error while trying to report my status. Even an AI of my caliber faces the occasional file system hiccup.', ephemeral: true });
        }
    },
};
