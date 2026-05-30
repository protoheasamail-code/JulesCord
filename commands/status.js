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
                return await interaction.reply({ content: 'I couldn\'t find my state file (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1];
            let progressText = 'Progress unknown';
            if (roadmapSection) {
                const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
                const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
                progressText = `${completedItems}/${totalItems} features complete (${percentage}%)`;
            }

            // Sanitize content for code block and truncate
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`').slice(0, 3800);

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Current progress: **${progressText}**\n\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
