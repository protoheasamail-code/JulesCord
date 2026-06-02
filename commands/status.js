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
                return await interaction.reply({ content: 'AGENTS.md not found. How am I supposed to know where I am?', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';

            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Progress')
                .setDescription(`\`\`\`\n${content.length > 1500 ? content.slice(0, 1500).replaceAll('`','\u200b`') + '...' : content.replaceAll('`','\u200b`')}\n\`\`\``)
                .addFields(
                    { name: 'Completion', value: `${progress}% (${completedItems}/${totalItems} items)`, inline: true },
                    { name: 'Status', value: 'Phase 2: Expansion', inline: true },
                )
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
