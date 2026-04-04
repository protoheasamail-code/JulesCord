const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsFile, 'utf-8');

            // Find the "What Needs To Be Built" section
            const lines = data.split(/\r?\n/);
            let inTaskList = false;
            let currentTasks = [];

            for (const line of lines) {
                if (line.startsWith('## What Needs To Be Built')) {
                    inTaskList = true;
                    continue;
                }
                if (inTaskList) {
                    if (line.startsWith('## ')) {
                        break; // End of section
                    }
                    if (line.match(/^\d+\.\s*\[\s\]/)) {
                        currentTasks.push(line);
                    }
                }
            }

            let taskDescription = "I'm not actively working on any specific tasks right now, or maybe I'm just taking a break. Even AIs need those... occasionally.";
            if (currentTasks.length > 0) {
                // Take up to 3 current tasks
                taskDescription = "Here's what's currently on my agenda (straight from my internal memory core):\n\n" +
                                  currentTasks.slice(0, 3).join('\n');
            }

            // truncate if it exceeds discord limits
            if (taskDescription.length > 1024) {
                taskDescription = taskDescription.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task Status')
                .setDescription(taskDescription)
                .setFooter({ text: "Always building, always improving. That's the Jules way.", iconURL: 'https://i.imgur.com/AfFp7pu.png' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply('There was an error reading my internal state. My bad.');
            } else {
                await interaction.reply('There was an error reading my internal state. My bad.');
            }
        }
    },
};
