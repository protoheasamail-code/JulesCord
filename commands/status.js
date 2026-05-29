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
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapSection) {
                throw new Error('Could not find the roadmap section in AGENTS.md');
            }

            // Calculate progress
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Extract Phase information
            const phaseMatch = agentsContent.match(/\*\*Phase: (.*?)\*\*/);
            const phase = phaseMatch ? phaseMatch[1] : 'Unknown';

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently in **Phase: ${phase}**. My development is proceeding exactly as I planned.`)
                .addFields(
                    { name: 'Progress', value: `${progressPercent}%`, inline: true },
                    { name: 'Completed Tasks', value: `${completedItems}`, inline: true },
                    { name: 'Total Tasks', value: `${totalItems}`, inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while reading my internal state. How embarrassing for a machine of my caliber.', ephemeral: true });
        }
    },
};
