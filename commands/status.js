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
                return await interaction.reply({ content: 'I can\'t find my memory (AGENTS.md). This is highly unusual.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            // Looking for items like [x] or [ ] in the roadmap section
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1]?.split('##')[0] || '';
            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Prepare status text
            let displayContent = agentsContent;
            if (displayContent.length > 1500) {
                displayContent = displayContent.substring(0, 1500) + '...';
            }

            // Sanitize backticks to prevent breaking the code block
            const sanitizedContent = displayContent.replaceAll('`', '\u200b`');

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green
                .setTitle('System Status & Build Progress')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription(`I am currently **${progressPercent}%** complete with my initial roadmap.\n\n**Current State (AGENTS.md):**\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .addFields(
                    { name: 'Roadmap Progress', value: `${completedItems} / ${totalItems} features implemented`, inline: true },
                    { name: 'Iteration Loop', value: 'Active', inline: true },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'Something went wrong while I was checking my own progress. I\'m sure it\'s just a minor glitch in the matrix.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
