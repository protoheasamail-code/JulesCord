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

            // Find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const roadmapIndex = agentsContent.indexOf(roadmapHeader);

            let progressDescription = "Roadmap not found in AGENTS.md.";
            let percentage = 0;

            if (roadmapIndex !== -1) {
                const roadmapContent = agentsContent.slice(roadmapIndex + roadmapHeader.length);
                const nextSectionIndex = roadmapContent.indexOf('##');
                const roadmapItems = nextSectionIndex !== -1
                    ? roadmapContent.slice(0, nextSectionIndex)
                    : roadmapContent;

                const totalItemsMatch = roadmapItems.match(/\[[x ]\]/g);
                const completedItemsMatch = roadmapItems.match(/\[x\]/g);

                const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
                const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;

                if (totalItems > 0) {
                    percentage = Math.round((completedItems / totalItems) * 100);
                }

                progressDescription = `JulesCord is currently **${percentage}%** complete.\n\n` +
                    `Total Roadmap Items: ${totalItems}\n` +
                    `Completed: ${completedItems}\n` +
                    `Remaining: ${totalItems - completedItems}`;
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Project Status — JulesCord')
                .setDescription(progressDescription)
                .addFields(
                    { name: 'Current Phase', value: 'Phase 2: Informational Commands', inline: false }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
