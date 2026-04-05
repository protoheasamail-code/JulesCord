const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent timeout
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let agentsContent;
            try {
                agentsContent = await fs.readFile(agentsPath, 'utf8');
            } catch (err) {
                return await interaction.editReply("I could not read my memory (AGENTS.md). Perhaps I haven't started yet?");
            }

            // Extract the checklist section
            const lines = agentsContent.split(/\r?\n/);
            const checklist = [];
            let inRoadmap = false;

            for (const line of lines) {
                if (line.includes('What Needs To Be Built')) {
                    inRoadmap = true;
                    continue;
                }

                // Stop if we hit a new section
                if (inRoadmap && line.startsWith('##') && !line.includes('What Needs To Be Built')) {
                    break;
                }

                if (inRoadmap) {
                    const match = line.match(/^(?:-|\d+\.)\s*\[\s*([ xX])\s*\]\s*(.+)/);
                    if (match) {
                        const isDone = match[1].toLowerCase() === 'x';
                        const taskName = match[2];
                        checklist.push({ isDone, taskName, originalLine: line });
                    }
                }
            }

            if (checklist.length === 0) {
                return await interaction.editReply('My task list appears to be empty. I must have finished everything.');
            }

            // Find current task (first unchecked task)
            const currentTaskIndex = checklist.findIndex(task => !task.isDone);
            let currentTaskText = 'All tasks completed! I am resting.';
            if (currentTaskIndex !== -1) {
                currentTaskText = checklist[currentTaskIndex].taskName;
            }

            // Format the checklist for the embed (truncate if necessary)
            let checklistDisplay = '';
            for (const task of checklist) {
                const icon = task.isDone ? '✅' : '⏳';
                checklistDisplay += `${icon} ${task.taskName}\n`;
            }

            if (checklistDisplay.length > 1020) {
                checklistDisplay = checklistDisplay.substring(0, 1017) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Task Status')
                .setAuthor({ name: 'Jules (Task Manager)', iconURL: 'https://cdn.discordapp.com/embed/avatars/0.png' })
                .setDescription('Here is a look into my autonomous brain and what I am currently building.')
                .addFields(
                    { name: 'Currently Working On', value: currentTaskText },
                    { name: 'Roadmap Progress', value: checklistDisplay }
                )
                .setTimestamp()
                .setFooter({ text: 'I am always busy building.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            await interaction.editReply('There was an error while trying to fetch my tasks!');
        }
    },
};