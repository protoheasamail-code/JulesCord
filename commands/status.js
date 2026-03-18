const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        // Defer reply for potentially slow operations
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return interaction.editReply({ content: 'I could not find `AGENTS.md`. It seems I have no memory of my current state.' });
            }

            const agentsMd = fs.readFileSync(agentsMdPath, 'utf8');

            // Find the "What Needs To Be Built (in order)" section and the "Completed Work" section
            const startMarker = '## What Needs To Be Built (in order)';
            const endMarker = '## Rules';

            const startIndex = agentsMd.indexOf(startMarker);
            const endIndex = agentsMd.indexOf(endMarker, startIndex);

            let statusDescription = 'I am currently reading my own state file `AGENTS.md`. Here is my current status:\n\n';
            if (startIndex !== -1 && endIndex !== -1) {
                const todoListRaw = agentsMd.substring(startIndex + startMarker.length, endIndex).trim();

                // Discord embed descriptions have a limit of 4096 characters
                // Truncate safely if the list gets too long
                const maxDescriptionLength = 3800;
                let todoList = todoListRaw;

                if (todoList.length > maxDescriptionLength) {
                    todoList = todoList.substring(0, maxDescriptionLength) + '\n...[truncated]...';
                }

                statusDescription += '```markdown\n' + todoList + '\n```';
            } else {
                statusDescription = 'Could not parse the todo list from `AGENTS.md`.';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: statusDescription,
                footer: {
                    text: 'JulesCord — Powered by an AI autonomously building its own features.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply({ content: 'I encountered an error while trying to read my own mind.' });
        }
    },
};