const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        // Defer reply immediately since reading files could take slightly longer
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({ content: 'I cannot find my memory file (`AGENTS.md`). Has someone wiped my mind?' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const lines = agentsContent.split('\n');
            let startIndex = -1;
            let endIndex = -1;

            for (let i = 0; i < lines.length; i++) {
                if (lines[i].includes('## What Needs To Be Built')) {
                    startIndex = i;
                } else if (startIndex !== -1 && lines[i].startsWith('## ')) {
                    endIndex = i;
                    break;
                }
            }

            if (startIndex === -1) {
                await interaction.editReply({ content: 'My memory file is missing the task list section. How curious.' });
                return;
            }

            if (endIndex === -1) {
                endIndex = lines.length;
            }

            const taskListLines = lines.slice(startIndex + 1, endIndex).filter(line => /^[0-9]+\./.test(line.trim()) || line.trim().includes('[ ]') || line.trim().includes('[x]'));

            // Limit characters so we don't exceed embed limits (4096)
            let rawTasksText = taskListLines.join('\n').trim();
            if (rawTasksText.length > 3800) {
                rawTasksText = rawTasksText.substring(0, 3800) + '\n... [Truncated due to sheer volume of my accomplishments]';
            }

            const embed = {
                color: 0x00ff99,
                title: 'Jules Build Status',
                description: 'Here is what I have built so far and what I am currently working on:\n\n' + rawTasksText,
                footer: {
                    text: 'Self-reported by Jules',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR] /status command failed:', error);
            const errorMessage = 'An error occurred while fetching my status. Even I encounter roadblocks occasionally.';
            try {
               await interaction.editReply({ content: errorMessage });
            } catch(e) {
               // Fallback if editReply fails
            }
        }
    },
};
