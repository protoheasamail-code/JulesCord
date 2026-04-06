const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on the autonomous loop.'),
    async execute(interaction) {
        // Defer reply because reading files could take a moment and we don't want the interaction to timeout.
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf-8');

            const lines = data.split(/\r?\n/);
            const todoTasks = [];

            for (const line of lines) {
                // Regex to match our uncompleted numbered list items (e.g. "5. [ ] `/about` slash command")
                const match = line.match(/^(?:\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    todoTasks.push(match[1]);
                }
            }

            let taskDescription = 'No current tasks found! I might be taking a well-deserved break, or plotting world domination.';

            if (todoTasks.length > 0) {
                // Formatting the list
                taskDescription = todoTasks.map(t => `• ${t}`).join('\n');
            }

            // Ensure we don't exceed Discord's 1024 char limit for embed fields
            if (taskDescription.length > 1024) {
                taskDescription = taskDescription.substring(0, 1021) + '...';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange color
                .setTitle('Current Build Status')
                .setDescription("Here is what I'm actively working on during my current autonomous loop sprint:")
                .addFields(
                    { name: 'Pending Tasks', value: taskDescription }
                )
                .setFooter({ text: 'JulesCord — Autonomously building, 15 minutes at a time.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            await interaction.editReply({ content: 'There was an error while trying to read my internal task list. Even perfection has momentary hiccups.' });
        }
    },
};
