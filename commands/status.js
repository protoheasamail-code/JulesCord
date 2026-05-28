const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Parse progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1];
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for Discord code block
            const sanitizedContent = agentsContent.length > 4000
                ? agentsContent.slice(0, 3997) + '...'
                : agentsContent;

            const displayContent = sanitizedContent.replaceAll('`', '\u200b`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently **${percentage}%** complete with my planned features.\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
                .addFields(
                    { name: 'Completed', value: `${completedItems}`, inline: true },
                    { name: 'Total Tasks', value: `${totalItems}`, inline: true },
                    { name: 'Progress', value: `${percentage}%`, inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while reading my status!')
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
