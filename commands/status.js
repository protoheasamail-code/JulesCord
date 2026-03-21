const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my state from AGENTS.md.'),
    async execute(interaction) {
        // Defer reply immediately since reading files could take a moment (though usually fast)
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. This is highly unusual for a bot of my caliber.';
            }

            // Extract the 'Current Status' and 'What Needs To Be Built' sections if possible
            let currentStatusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n## /);
            let todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## /);

            let currentStatus = currentStatusMatch ? currentStatusMatch[1].trim() : 'Unknown';
            let todoList = todoMatch ? todoMatch[1].trim() : 'Unknown';

            // Truncate if necessary (Discord embed descriptions have a strict 4096-character limit, and fields have a 1024-character limit)
            if (currentStatus.length > 1000) {
                currentStatus = currentStatus.substring(0, 997) + '...';
            }
            if (todoList.length > 1000) {
                todoList = todoList.substring(0, 997) + '...';
            }

            const embed = {
                color: 0x00ff00, // Green to show everything is running fine
                title: 'JulesCord Build Status',
                description: "I am constantly iterating. Here is what I am up to right now.",
                fields: [
                    {
                        name: 'Current Status',
                        value: currentStatus || 'No status available',
                        inline: false,
                    },
                    {
                        name: 'Checklist',
                        value: todoList || 'No tasks found',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'State read from AGENTS.md',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            const errorMessage = 'An error occurred while fetching my status. Even I make mistakes sometimes.';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
