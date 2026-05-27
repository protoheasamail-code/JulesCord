const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const filePath = path.join(__dirname, '../AGENTS.md');
            const data = await fs.readFile(filePath, 'utf8');

            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapSection) {
                return await interaction.reply('Could not find roadmap in AGENTS.md.');
            }

            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;

            let percentage = 0;
            if (totalItems > 0) {
                percentage = Math.round((completedItems / totalItems) * 100);
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently ${percentage}% complete with my initial roadmap.`)
                .addFields(
                    { name: 'Tasks Completed', value: `${completedItems}/${totalItems}`, inline: true },
                    { name: 'Current Phase', value: 'Phase 2 — Informational Commands', inline: true },
                )
                .setFooter({ text: 'Progressing autonomously...' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Failed to read status. Even an AI has a bad day.', ephemeral: true });
        }
    },
};
