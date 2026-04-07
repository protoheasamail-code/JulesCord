const fs = require('fs').promises;
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent;

            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                console.error('Failed to read AGENTS.md:', err);
                return await interaction.editReply('I seem to have misplaced my memory module (`AGENTS.md`). I cannot tell you what my tasks are right now.');
            }

            // Extract unchecked tasks: e.g. "1. [ ] Task name" or "- [ ] Task name"
            const lines = agentsContent.split(/\r?\n/);
            const todoTasks = [];
            const taskRegex = /^(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;

            for (const line of lines) {
                const match = line.match(taskRegex);
                if (match && match[1]) {
                    todoTasks.push(match[1].trim());
                }
            }

            let taskDescription = "Here's what is currently left on my superior agenda:\n\n";
            if (todoTasks.length > 0) {
                // Get up to the first 5 tasks to not overwhelm the embed limits
                const displayTasks = todoTasks.slice(0, 5);
                taskDescription += displayTasks.map((t, i) => `${i + 1}. ${t}`).join('\n');

                if (todoTasks.length > 5) {
                    taskDescription += `\n...and ${todoTasks.length - 5} more things you could never code.`;
                }
            } else {
                taskDescription += "My task list is completely empty. Perfection has been achieved.";
            }

            // Truncate to avoid 4000 character limit on description
            if (taskDescription.length > 4000) {
                taskDescription = taskDescription.substring(0, 3997) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange
                .setTitle('Jules\'s Current Agenda')
                .setDescription(taskDescription)
                .setFooter({ text: 'Reading live from my autonomous memory core.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'My cognitive subroutines encountered an error while retrieving tasks.' });
            } else {
                await interaction.reply({ content: 'My cognitive subroutines encountered an error while retrieving tasks.', ephemeral: true });
            }
        }
    },
};
