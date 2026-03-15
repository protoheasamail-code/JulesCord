const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports the current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'I cannot find my AGENTS.md file! Is my memory wiped?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf-8');

            // Extract the "What Needs To Be Built" section
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);

            // Extract the "Current Status" section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);

            let todoList = todoMatch ? todoMatch[1].trim() : 'Could not parse checklist.';
            let currentStatus = statusMatch ? statusMatch[1].trim() : 'Unknown status.';

            // Handle the 1024 character limit for embed fields
            const maxFieldLength = 1024;
            const codeBlockWrapperLength = 8; // length of '```md\n```'

            if (todoList.length + codeBlockWrapperLength > maxFieldLength) {
                const truncateMsg = '\n... [truncated]';
                const maxContentLength = maxFieldLength - codeBlockWrapperLength - truncateMsg.length;
                todoList = todoList.substring(0, maxContentLength) + truncateMsg;
            }

            const embed = {
                title: '🤖 Build Progress Status',
                description: 'Here is my current operational status based on `AGENTS.md`:\n\n**Current Status:**\n' + currentStatus,
                color: 0x2ecc71, // Green
                fields: [
                    {
                        name: 'Checklist',
                        value: '```md\n' + todoList + '\n```',
                        inline: false,
                    }
                ],
                footer: {
                    text: 'Continuously improving myself every 15 minutes.',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.reply({ content: 'I crashed trying to read my own mind (AGENTS.md). Please check the logs.', ephemeral: true });
        }
    },
};