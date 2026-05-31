const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord.'),
    async execute(interaction) {
        const agentsPath = path.join(process.cwd(), 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return await interaction.reply({ content: 'The AGENTS.md state file is missing. I might be experiencing an existential crisis.', ephemeral: true });
        }

        try {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)');
            let progressText = 'Progress: Unknown';

            if (roadmapSection.length >= 2) {
                const tasks = roadmapSection[1].match(/\[[x ]\]/g) || [];
                const completed = roadmapSection[1].match(/\[x\]/g) || [];
                const percentage = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;
                progressText = `Build Progress: ${percentage}% (${completed.length}/${tasks.length} features complete)`;
            }

            // Sanitize content for code block
            const sanitizedContent = content.length > 3800 ? content.slice(0, 3800) + '...' : content;
            const displayContent = sanitizedContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Development Status')
                .setDescription(`### ${progressText}\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = 'I failed to read my own state. This is highly unusual for an agent of my caliber.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorResponse });
            } else {
                await interaction.reply({ content: errorResponse, ephemeral: true });
            }
        }
    },
};
