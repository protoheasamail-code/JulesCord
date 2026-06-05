const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build progress of JulesCord by reading the state file.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I cannot find my state file (AGENTS.md). This is concerning.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = agentsContent.split('## What Needs To Be Built (in order)')[1] || '';
            const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
            const completedItemsMatch = roadmapSection.match(/\[x\]/g);

            const total = totalItemsMatch ? totalItemsMatch.length : 0;
            const completed = completedItemsMatch ? completedItemsMatch.length : 0;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Build Status')
                .setDescription(`\`\`\`markdown\n${agentsContent.substring(0, 1500)}${agentsContent.length > 1500 ? '...' : ''}\n\`\`\``.replaceAll('`', '\u200b`'))
                .addFields(
                    { name: 'Progress', value: `${completed}/${total} features completed (${percentage}%)` },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!');

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [errorEmbed], ephemeral: true });
            } else {
                await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }
        }
    },
};
