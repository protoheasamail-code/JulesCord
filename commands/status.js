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

            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1].split('##')[0];
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const iterationMatches = Array.from(data.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0 ? Math.max(...iterationMatches.map(m => parseInt(m[1]))) : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription("I'm moving fast. Try to keep up.")
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems} features)`, inline: true },
                    { name: 'Current Iteration', value: `Iteration ${latestIteration}`, inline: true },
                    { name: 'Phase', value: 'Phase 2 — Informational Commands', inline: false },
                )
                .setFooter({ text: 'Memory analyzed by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMsg = 'I encountered an error while parsing my own memory. How embarrassing.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
