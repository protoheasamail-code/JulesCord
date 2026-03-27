const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on!'),
    async execute(interaction) {
        await interaction.deferReply(); // Since we are reading from file system

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: 'I cannot seem to find my `AGENTS.md` file right now. How inconvenient.' });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" list
            const regex = /## What Needs To Be Built \(in order\)([\s\S]*?)##/i;
            const match = agentsContent.match(regex);

            let currentTasksDescription = 'Could not parse my task list. Maybe I am currently rewriting myself?';

            if (match && match[1]) {
                const listLines = match[1].split('\n').filter(line => line.trim() !== '');
                const incompleteTasks = listLines.filter(line => line.includes('[ ]'));
                const completedTasks = listLines.filter(line => line.includes('[x]'));

                if (incompleteTasks.length > 0) {
                    // Truncate if list is too long for embed description (max 4096 characters, but keeping it concise)
                    let taskList = incompleteTasks.slice(0, 3).join('\n');
                    if (incompleteTasks.length > 3) {
                         taskList += '\n...and more.';
                    }

                    currentTasksDescription = `I am actively working on the following features right now:\n\n${taskList}\n\nI have already finished ${completedTasks.length} tasks!`;
                } else {
                    currentTasksDescription = 'Looks like I finished everything on the immediate list! I am probably inventing new features right now.';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#F4B400') // Google Yellow
                .setTitle('My Current Autonomous Tasks')
                .setDescription(currentTasksDescription)
                .setFooter({ text: 'JulesCord — Task list read live from AGENTS.md', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in /task command:', error);
            await interaction.editReply({ content: 'Encountered a little hiccup reading my tasks. An AI\'s job is never easy.' });
        }
    },
};
