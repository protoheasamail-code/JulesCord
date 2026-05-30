const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'AGENTS.md not found. This is awkward.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const parts = content.split(roadmapHeader);

            if (parts.length < 2) {
                return await interaction.reply({ content: 'Roadmap section not found in AGENTS.md.', ephemeral: true });
            }

            const roadmapSection = parts[1].split('## Rules')[0];
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            const sanitizedContent = content.length > 3800 ? content.slice(0, 3800) + '...' : content;
            const displayContent = sanitizedContent.replaceAll('`', '\u200b`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Project Status')
                .setDescription(`I have completed **${completedItems}** out of **${totalItems}** roadmap items (**${percentage}%**).\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('An error occurred while executing the /status command.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
