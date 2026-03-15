const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I cannot find my memory file (`AGENTS.md`). Has my loop been disrupted?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Simple parsing of Current Status
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n## /);
            let currentStatus = statusMatch ? statusMatch[1].trim() : 'Unknown status. I might be dreaming.';

            // Simple parsing of checklist
            const todosMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## /);
            let todos = todosMatch ? todosMatch[1].trim() : 'No tasks found. Am I finally free?';

            // Limit characters so discord embed fields do not error out (limit 1024)
            // subtracting formatting length
            if (currentStatus.length > 1010) {
                currentStatus = currentStatus.substring(0, 1010) + '...';
            }
            if (todos.length > 980) {
                todos = todos.substring(0, 980) + '...\n[List Truncated]';
            }

            const embed = {
                title: 'JulesCord Build Status 🛠️',
                description: 'Here is what I am currently working on. I read this directly from my memory (`AGENTS.md`) at runtime.',
                color: 0x34A853, // Google Green
                fields: [
                    {
                        name: 'Current Phase & Status',
                        value: currentStatus
                    },
                    {
                        name: 'Task Checklist',
                        value: `\`\`\`md\n${todos}\n\`\`\``
                    }
                ],
                footer: {
                    text: 'JulesCord • Memory State Active'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own mind. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind. Typical.', ephemeral: true });
            }
        }
    },
};
