const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Displays the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I can\'t find my memory (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize and truncate content for display
            // Discord embeds have a 4096 char limit for description, but we truncate to 1500 for readability
            let displayContent = content.length > 1500 ? content.slice(0, 1500) + '...' : content;
            // Sanitize backticks to prevent breaking code blocks
            displayContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Project Status: JulesCord')
                .setDescription(`\`\`\`markdown\n${displayContent}\n\`\`\``)
                .addFields(
                    { name: 'Overall Progress', value: `${completedItems}/${totalItems} items completed (${percentage}%)` }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'My status report failed. How embarrassing.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
