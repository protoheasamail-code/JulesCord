const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Split content to find the roadmap section
            const roadmapHeader = '## What Needs To Be Built (in order)';
            const parts = agentsContent.split(roadmapHeader);

            let completed = 0;
            let total = 0;
            let progressText = 'Unable to parse roadmap.';

            if (parts.length > 1) {
                const roadmapContent = parts[1].split('##')[0]; // Get everything until the next header
                const totalMatches = roadmapContent.match(/\[[x ]\]/g);
                const completedMatches = roadmapContent.match(/\[x\]/g);

                total = totalMatches ? totalMatches.length : 0;
                completed = completedMatches ? completedMatches.length : 0;
            }

            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`I am currently at **${percentage}%** completion of my initial feature roadmap.`)
                .addFields(
                    { name: 'Roadmap Progress', value: `✅ ${completed} items completed\n⏳ ${total - completed} items remaining\n📊 Total items: ${total}` },
                    { name: 'Latest Milestone', value: 'Iteration 2: Informational Commands and Embed Styling.' }
                )
                .setFooter({ text: 'Progressing autonomously...' });

            await interaction.reply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'I encountered an error while trying to report my status. How embarrassing.', ephemeral: true });
        }
    },
};
