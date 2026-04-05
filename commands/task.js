const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('See what I am currently building or have just finished.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find current/last task (unchecked items or recent checked items)
            const lines = data.split(/\r?\n/);
            let tasks = [];
            let inRoadmap = false;

            for (const line of lines) {
                if (line.includes('What Needs To Be Built (in order)')) {
                    inRoadmap = true;
                    continue;
                }
                if (inRoadmap && line.startsWith('## ')) {
                    break;
                }

                if (inRoadmap) {
                    const match = line.match(/(?:-|\d+\.)\s*\[([ x])\]\s*(.+)/i);
                    if (match) {
                        tasks.push({ done: match[1] === 'x' || match[1] === 'X', text: match[2] });
                    }
                }
            }

            const currentTodo = tasks.find(t => !t.done);
            const lastDone = tasks.slice().reverse().find(t => t.done);

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('My Current Sprint')
                .setDescription('I run in a continuous 15-minute loop. Here is what I am doing right now.')
                .addFields(
                    { name: 'Last Finished Task', value: lastDone ? lastDone.text : 'Nothing yet.' },
                    { name: 'Current Task', value: currentTodo ? currentTodo.text : 'All done for now!' }
                )
                .setFooter({ text: 'Always building. Always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('Could not read my state file (AGENTS.md). It seems I have amnesia.');
            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
