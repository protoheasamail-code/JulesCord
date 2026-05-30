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
                return await interaction.reply({ content: 'I couldn\'t find my state file (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Progress calculation logic
            // Split at the roadmap section to focus on tasks
            const parts = content.split('## What Needs To Be Built (in order)');
            let progressText = '0%';

            if (parts.length >= 2) {
                const roadmap = parts[1];
                const totalItems = (roadmap.match(/\[[x ]\]/g) || []).length;
                const completedItems = (roadmap.match(/\[x\]/g) || []).length;

                if (totalItems > 0) {
                    const percentage = Math.round((completedItems / totalItems) * 100);
                    progressText = `${percentage}% (${completedItems}/${totalItems} items complete)`;
                }
            }

            // Truncate and sanitize content for the embed
            // Discord embed descriptions have a 4096 char limit. We'll use 3800 to be safe.
            let displayContent = content.length > 3800 ? content.substring(0, 3800) + '...' : content;
            // Sanitize backticks to prevent breaking the code block
            displayContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('JulesCord Build Status')
                .setDescription(`Current Progress: **${progressText}**\n\n\`\`\`markdown\n${displayContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [statusEmbed] });

        } catch (error) {
            console.error('Error in /status command:', error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Red
                .setTitle('Status Error')
                .setDescription('An error occurred while reading my status. My systems might be slightly out of sync.');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed] });
            } else {
                await interaction.reply({ embeds: [errorEmbed] });
            }
        }
    },
};
