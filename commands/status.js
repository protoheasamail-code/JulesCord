const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.reply({ content: 'AGENTS.md not found. Am I even real?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Calculate progress
            const roadmapPart = agentsContent.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapPart.match(/\[[ x]\]/g) || []).length;
            const completedItems = (roadmapPart.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize and truncate content for embed
            let displayContent = agentsContent.length > 1500 ? agentsContent.slice(0, 1500) + '...' : agentsContent;
            displayContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Status')
                .setDescription(`\`\`\`markdown\n${displayContent}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} items completed (${percentage}%)`, inline: true },
                    { name: 'Phase', value: '1 — Basic Features', inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(`Error in /status command: ${error}`);
            const errorResponse = { content: 'Failed to read my own state. This is highly irregular.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
