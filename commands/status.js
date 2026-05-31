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
                return await interaction.reply({ content: 'AGENTS.md not found. How am I supposed to know how far I\'ve come?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1];
            let progress = 0;
            let total = 0;
            let percentage = 0;

            if (roadmapSection) {
                const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
                const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
                total = totalItems;
                progress = completedItems;
                if (totalItems > 0) {
                    percentage = Math.round((completedItems / totalItems) * 100);
                }
            }

            const progressBar = '🟩'.repeat(Math.floor(percentage / 10)) + '⬜'.repeat(10 - Math.floor(percentage / 10));

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Project Status')
                .setDescription(`I am currently **${percentage}%** complete with the initial roadmap.\n\n${progressBar} (${progress}/${total})\n\n**AGENTS.md (truncated):**\n\`\`\`markdown\n${agentsContent.substring(0, 1500).replaceAll('`', '\u200b`')}...\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('An error occurred while executing the /status command.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
