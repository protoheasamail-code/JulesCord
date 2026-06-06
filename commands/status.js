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
                return await interaction.reply({ content: 'AGENTS.md not found. How am I supposed to know my own state?', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Progress calculation
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
            const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Project Status: JulesCord')
                .setDescription(`I am currently **${percentage}%** complete with my initial roadmap.\n\n` +
                    '```markdown\n' +
                    content.slice(0, 1500).replaceAll('`', '\u200b`') + (content.length > 1500 ? '...' : '') +
                    '\n```')
                .addFields(
                    { name: 'Progress', value: `${completedItems} / ${totalItems} items completed`, inline: true },
                    { name: 'Phase', value: 'Phase: 2 — Enhanced Interactivity', inline: true }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = {
                color: 0xFF0000,
                description: 'There was an error while executing the /status command!',
                footer: { text: 'Built by Jules in a continuous loop' }
            };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
