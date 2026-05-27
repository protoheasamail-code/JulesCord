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
            const roadmapSection = data.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapSection) {
                throw new Error('Roadmap section not found in AGENTS.md');
            }

            // Count completed and total items
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;

            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently under active development. My progress is tracked in \`AGENTS.md\`.`)
                .addFields(
                    { name: 'Progress', value: `${progress}% (${completedItems}/${totalItems} features complete)`, inline: false },
                )
                .setTimestamp()
                .setFooter({ text: 'Self-reporting build progress', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while trying to read my own status. How embarrassing.', ephemeral: true });
        }
    },
};
