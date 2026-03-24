const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my state file (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
        let statusContent = 'Could not read my state file. Have I lost my memory?';
        let todoList = [];
        let completedList = [];

        try {
            if (fs.existsSync(agentsFilePath)) {
                const agentsData = fs.readFileSync(agentsFilePath, 'utf8');

                // Parse the What Needs To Be Built section
                const buildSectionMatch = agentsData.match(/## What Needs To Be Built \(in order\)([\s\S]*?)(?:##|$)/);
                if (buildSectionMatch) {
                    const lines = buildSectionMatch[1].trim().split('\n');
                    for (const line of lines) {
                        if (line.includes('[x]')) {
                            completedList.push(line.trim());
                        } else if (line.includes('[ ]')) {
                            todoList.push(line.trim());
                        }
                    }
                }
            }

            // Truncate if lists get too long to fit in embed limits
            let description = 'Here is what I have built so far:\n\n';
            if (completedList.length > 0) {
                description += '**Completed:**\n' + completedList.join('\n').substring(0, 1000) + '\n\n';
            } else {
                description += '**Completed:** Nothing yet!\n\n';
            }

            if (todoList.length > 0) {
                description += '**To Do:**\n' + todoList.join('\n').substring(0, 1000);
            } else {
                description += '**To Do:** Nothing! I might be finished, or just lazy.';
            }

            statusContent = description.substring(0, 3800); // Max description limit

        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            statusContent = `Error reading my state file: ${error.message}`;
        }

        const statusEmbed = {
            color: 0x00ff00,
            title: 'JulesCord Build Status',
            description: statusContent,
            footer: {
                text: 'JulesCord • Autonomous AI • Status Command',
            },
            timestamp: new Date().toISOString(),
        };

        await interaction.editReply({ embeds: [statusEmbed] });
    },
};
