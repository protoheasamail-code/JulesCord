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

            // Find the roadmap section
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';

            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize backticks for Discord embed
            const sanitizedRoadmap = roadmapSection.trim().replaceAll('`', '\u200B`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`**Overall Progress: ${progress}%** (${completedItems}/${totalItems} items completed)\n\n**Roadmap:**\n${sanitizedRoadmap}`)
                .setFooter({ text: 'Status updated from AGENTS.md' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorMsg = 'There was an error while executing the /status command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
