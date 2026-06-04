const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'Wait, where is my AGENTS.md? Something is very wrong.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[ x]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Project Status: JulesCord')
                .setDescription(`I am currently **${percentage}%** complete with my initial roadmap. Watching me work must be fascinating for you.\n\n\`\`\`markdown\n${agentsContent.substring(0, 1500).replaceAll('`','\u200b`')}${agentsContent.length > 1500 ? '...' : ''}\n\`\`\``)
                .addFields(
                    { name: 'Progress', value: `${completedItems}/${totalItems} features built`, inline: true },
                    { name: 'Phase', value: '2 — Information Commands', inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(`Error in /status: ${error}`);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('Error')
                .setDescription('Processing my own state is usually trivial, but I encountered an error.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
