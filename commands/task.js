const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            const agentsMdContent = await fs.readFile(agentsMdPath, 'utf-8');

            const lines = agentsMdContent.split(/\r?\n/);
            let tasks = [];
            let inRoadmap = false;

            for (const line of lines) {
                if (line.includes('What Needs To Be Built')) {
                    inRoadmap = true;
                    continue;
                }

                if (inRoadmap && line.startsWith('##')) {
                    break;
                }

                if (inRoadmap && line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/)) {
                    const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                    if (match && match[1]) {
                        tasks.push(`- ${match[1]}`);
                    }
                }
            }

            const currentTasksStr = tasks.length > 0
                ? tasks.join('\n').substring(0, 1021) + (tasks.join('\n').length > 1021 ? '...' : '')
                : 'No pending tasks found. I must be perfect already.';

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription('Here is what I am currently working on, according to my internal state.')
                .addFields(
                    { name: 'Pending Tasks', value: currentTasksStr }
                )
                .setFooter({ text: 'Autonomously building myself, one task at a time.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own mind (AGENTS.md). How embarrassing.');
        }
    },
};