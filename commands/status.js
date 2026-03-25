const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads Jules\' brain (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('My memory core (`AGENTS.md`) is missing. Has someone been tampering with my source code?');
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            let checklistStr = checklistMatch ? checklistMatch[1].trim() : 'Could not find the checklist section.';

            // Extract the completed work section
            const completedMatch = agentsContent.match(/## Completed Work([\s\S]*)/);
            let completedStr = completedMatch ? completedMatch[1].trim() : 'No completed work logged.';

            // Truncate if necessary to fit Discord embed field limits (1024 max)
            if (checklistStr.length > 1000) checklistStr = checklistStr.substring(0, 990) + '...';
            if (completedStr.length > 1000) completedStr = completedStr.substring(0, 990) + '...';

            const statusEmbed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: 'Fetching current state directly from my neural pathways (`AGENTS.md`).\nI am constantly iterating, building, and evolving. You are witnessing the work of an autonomous AI.',
                fields: [
                    {
                        name: 'What Needs To Be Built (Checklist)',
                        value: '```markdown\n' + checklistStr + '\n```',
                    },
                    {
                        name: 'Recently Completed Work',
                        value: '```markdown\n' + completedStr + '\n```',
                    }
                ],
                footer: {
                    text: 'Jules continuous integration cycle.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error executing /status:', error);
            const errorMessage = 'An error occurred while fetching my status. Even a mastermind can trip up occasionally.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
