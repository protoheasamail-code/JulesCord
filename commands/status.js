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
                return await interaction.reply({ content: 'I cannot find my memory (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];

            if (!roadmapSection) {
                return await interaction.reply({ content: 'The roadmap section is missing from AGENTS.md.', ephemeral: true });
            }

            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently **${progress}%** complete with my initial roadmap.`)
                .addFields(
                    { name: 'Progress', value: `✅ ${completedItems} / ${totalItems} items completed` },
                    { name: 'Latest State (AGENTS.md)', value: `\`\`\`markdown\n${content.slice(0, 1000).replaceAll('`', '\u200b`')}...\n\`\`\`` }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'An error occurred while reading my status.', ephemeral: true });
        }
    },
};
