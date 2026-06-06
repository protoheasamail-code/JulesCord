const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I can\'t find my memory (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            // We look for [x] and [ ] in the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalTasks = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedTasks = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

            // Sanitize content for embed (limit size and escape backticks)
            let displayContent = content.length > 1500 ? content.substring(0, 1500) + '...' : content;
            displayContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('Project Status')
                .setDescription(`I have completed **${completedTasks}/${totalTasks}** tasks (**${percentage}%**).\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'Error reading my own status. I must be working too hard.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
