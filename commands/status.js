const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'Wait, I can\'t find my memory (AGENTS.md)! This is embarrassing.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Prepare description
            let description = agentsContent.length > 1500 ? agentsContent.substring(0, 1500) + '...' : agentsContent;
            // Sanitize backticks for code block
            description = description.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${description}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} tasks completed (${progressPercent}%)`, inline: true },
                    { name: 'Phase', value: 'Phase 2: Enhanced Interactivity', inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
