const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I couldn\'t find my state file (AGENTS.md). This is highly unusual.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Parse progress
            const roadmapSection = content.split('## What Needs To Be Built')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for Discord
            const sanitizedContent = content.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3800 ? sanitizedContent.slice(0, 3800) + '...' : sanitizedContent;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription('### AGENTS.md Content\n```markdown\n' + truncatedContent + '\n```')
                .addFields(
                    { name: 'Overall Progress', value: `${progress}% (${completedItems}/${totalItems} items complete)` }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorReply = { content: 'Something went wrong while parsing my state. My intellect is vast, but the file system is fickle.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
