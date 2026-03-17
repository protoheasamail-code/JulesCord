const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 await interaction.reply({
                    embeds: [{
                        title: 'Build Status',
                        description: 'AGENTS.md file not found. I guess this is iteration zero?',
                        color: 0xE23636, // Red
                        footer: {
                            text: 'JulesCord — Autonomous Bot Status'
                        }
                    }]
                });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            const lines = agentsContent.split('\n');

            let currentStatus = 'No status found.';
            const statusIndex = lines.findIndex(line => line.startsWith('## Current Status'));
            if (statusIndex !== -1 && lines.length > statusIndex + 1) {
                currentStatus = lines[statusIndex + 1].trim() || (lines.length > statusIndex + 2 ? lines[statusIndex + 2].trim() : 'Unknown status.');
            }

            let todoList = [];
            let inTodoList = false;
            for (const line of lines) {
                if (line.startsWith('## What Needs To Be Built')) {
                    inTodoList = true;
                    continue;
                }
                if (inTodoList) {
                    if (line.startsWith('## ')) break;
                    // match numbers followed by dot e.g., "1. [x]" or "2. [ ]"
                    if (/^\d+\.\s+\[/.test(line)) {
                        todoList.push(line.trim());
                    }
                }
            }

            const maxDescriptionLength = 3800;
            let descriptionText = `**Current Status:**\n${currentStatus}\n\n**Task List:**\n${todoList.join('\n')}`;

            if (descriptionText.length > maxDescriptionLength) {
                 descriptionText = descriptionText.substring(0, maxDescriptionLength) + '...\n\n*(Truncated due to length)*';
            }

            await interaction.reply({
                embeds: [{
                    title: 'Jules Build Status',
                    description: descriptionText,
                    color: 0xF4B400, // Google Yellow
                    footer: {
                        text: 'JulesCord — Autonomous Bot Status'
                    }
                }]
            });

        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried to fetch my status, but my memory is a bit foggy right now.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried to fetch my status, but my memory is a bit foggy right now.', ephemeral: true });
            }
        }
    },
};