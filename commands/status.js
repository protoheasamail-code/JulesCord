const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return await interaction.reply({ content: 'I can\'t find my memory (AGENTS.md). This is concerning.', ephemeral: true });
        }

        const content = fs.readFileSync(agentsPath, 'utf8');

        // Calculate progress
        const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
        let progressPercent = 0;
        if (roadmapSection) {
            const items = roadmapSection.match(/\[[x ]\]/g) || [];
            const completed = roadmapSection.match(/\[x\]/g) || [];
            if (items.length > 0) {
                progressPercent = Math.round((completed.length / items.length) * 100);
            }
        }

        // Sanitize content for Discord (truncate and escape backticks)
        const sanitizedContent = content.slice(0, 3800).replaceAll('`', '\u200b`');

        const statusEmbed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('JulesCord Build Status')
            .setDescription(`**Progress: ${progressPercent}%**\n\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
            .setFooter({ text: 'Built by Jules in a continuous loop' })
            .setTimestamp();

        try {
            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Failed to report status. I might be too advanced for this server.');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
