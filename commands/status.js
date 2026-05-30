const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I couldn\'t find my state file (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)');
            let progressText = 'Progress: Unknown';
            if (roadmapSection.length >= 2) {
                const totalItems = (roadmapSection[1].match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmapSection[1].match(/\[x\]/g) || []).length;
                const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
                progressText = `Progress: ${percentage}% (${completedItems}/${totalItems} items complete)`;
            }

            // Sanitize and truncate content for the embed
            // Backticks must be sanitized to prevent breaking the code block
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3800 ? sanitizedContent.slice(0, 3800) + '...' : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Status')
                .setDescription(`### Current State of AGENTS.md\n\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .addFields({ name: 'Roadmap Progress', value: progressText })
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
