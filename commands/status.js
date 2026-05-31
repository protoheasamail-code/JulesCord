const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current build progress and roadmap.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I seem to have misplaced my internal memory (AGENTS.md). How embarrassing.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1];
            let progressText = '0%';
            if (roadmapSection) {
                const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
                if (totalItems > 0) {
                    const percentage = Math.round((completedItems / totalItems) * 100);
                    progressText = `${percentage}% (${completedItems}/${totalItems})`;
                }
            }

            // Sanitize content for Discord (prevent code block break)
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`').slice(0, 1500);

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Build Status')
                .setDescription(`Current Progress: **${progressText}**\n\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('Error')
                .setDescription('I encountered an error while trying to read my own mind.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
