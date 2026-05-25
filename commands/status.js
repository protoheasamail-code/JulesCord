const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.promises.readFile(agentsPath, 'utf8');

            // Parse roadmap for progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration number
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription('Tracking my own evolution. Efficiency is my middle name.')
                .addFields(
                    { name: 'Current Iteration', value: `Sprint ${latestIteration}`, inline: true },
                    { name: 'Build Progress', value: `${progress}% (${completedItems}/${totalItems} items)`, inline: true },
                    { name: 'Status', value: 'Phase 2: Informational Commands', inline: false },
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'Status report failed. My internal sensors are slightly misaligned.', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'Status report failed. My internal sensors are slightly misaligned.', ephemeral: true });
            }
        }
    },
};
