const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'AGENTS.md not found. This is awkward.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            // Find the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
            let progressText = '0%';
            if (roadmapSection) {
                const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
                if (totalItems > 0) {
                    progressText = `${Math.round((completedItems / totalItems) * 100)}% (${completedItems}/${totalItems} items completed)`;
                }
            }

            // Prepare description - truncate and sanitize
            const displayContent = content.length > 1500 ? content.substring(0, 1500) + '...' : content;
            const sanitizedContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Status: JulesCord')
                .setDescription(`Current Progress: **${progressText}**\n\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing the status command!')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
