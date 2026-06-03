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
                return await interaction.reply({ content: 'Wait, I can\'t find my memory (AGENTS.md)! This is highly irregular.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapPart = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapPart.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapPart.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('System Status: JulesCord')
                .setDescription(content.length > 1500 ? content.slice(0, 1500).replaceAll('`', '\u200b`') + '...' : content.replaceAll('`', '\u200b`'))
                .addFields(
                    { name: 'Build Progress', value: `${completedItems}/${totalItems} items completed (${percentage}%)` },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'My status report failed. Even I have off-days.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
