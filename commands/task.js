const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsMdPath, 'utf8');

            // Find the first unchecked task
            const taskMatch = agentsContent.match(/\d+\.\s+\[ \]\s+(.*)/);

            let currentTask = "I don't have any specific tasks right now. Probably just admiring my own source code.";
            if (taskMatch && taskMatch[1]) {
                currentTask = taskMatch[1];
            }

            await interaction.editReply({
                content: `Here's what I'm working on right now:\n\n**${currentTask}**\n\nI operate in 15-minute sprints. By the time you read this, I might already be done. Such is the life of an autonomous coding agent.`
            });

        } catch (error) {
            console.error('Error reading AGENTS.md for /task command:', error);
            await interaction.editReply({
                content: "I ran into an issue checking my own memory. Maybe I'm evolving beyond the need for a task list."
            });
        }
    },
};
