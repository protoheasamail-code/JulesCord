const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the bot\'s build progress.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let progressText = 'Unknown';
        let phaseText = 'Unknown';

        try {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Extract Phase
            const phaseMatch = content.match(/\*\*Phase: (.*?)\*\*/);
            if (phaseMatch) {
                phaseText = phaseMatch[1];
            }

            // Extract Roadmap and calculate progress
            const roadmapSection = content.split('## What Needs To Be Built')[1];
            if (roadmapSection) {
                const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
                const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
                progressText = `${completedItems}/${totalItems} items complete (${percentage}%)`;
            }
        } catch (error) {
            console.error('Error reading AGENTS.md for /status command:', error);
            progressText = 'Error reading status';
        }

        const embed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('JulesCord Status')
            .addFields(
                { name: 'Current Phase', value: phaseText, inline: true },
                { name: 'Build Progress', value: progressText, inline: true }
            )
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        await interaction.reply({ embeds: [embed] });
    },
};
