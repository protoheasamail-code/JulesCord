const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Defer reply because reading files could take a moment and we don't want to timeout.
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Extract the checklist from AGENTS.md
            const lines = agentsContent.split(/\r?\n/);

            let currentTask = "Not currently working on a specific task or reading failed.";
            let inChecklist = false;
            const checklistItems = [];

            for (const line of lines) {
                if (line.startsWith('## What Needs To Be Built')) {
                    inChecklist = true;
                    continue;
                }

                if (inChecklist && line.startsWith('## ')) {
                    inChecklist = false;
                    continue;
                }

                if (inChecklist && /^(?:-|\d+\.)\s*\[\s*\]/.test(line)) {
                     const match = line.match(/^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                     if (match && match[1]) {
                        checklistItems.push(match[1]);
                     }
                }
            }

            if (checklistItems.length > 0) {
                currentTask = checklistItems[0];
            } else {
                 currentTask = "All roadmap tasks completed! Checking memory for new directives.";
            }

            // Truncate to avoid 1024 char limit
            if (currentTask.length > 1021) {
                currentTask = currentTask.substring(0, 1021) + "...";
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green for status ok
                .setTitle('JulesCord Build Status')
                .setDescription('Here is my current operational status based on `AGENTS.md`.')
                .addFields(
                    { name: 'Current Target', value: currentTask }
                )
                .setFooter({ text: 'Status retrieved autonomously' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). It seems I am temporarily amnesiac.' });
        }
    },
};
