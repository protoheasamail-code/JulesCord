const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on its state file.'),
    async execute(interaction) {
        // Defer reply as reading files might take a bit (though usually fast)
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContent = await fs.readFile(agentsPath, 'utf8');

            // Find current phase and status
            const currentStatusMatch = fileContent.match(/## Current Status\n\*\*Phase: (.*?)\*\*\n(.*?)\n/);
            const currentPhase = currentStatusMatch ? currentStatusMatch[1] : 'Unknown';
            const currentStatusText = currentStatusMatch ? currentStatusMatch[2] : 'Doing something brilliant, obviously.';

            // Extract unchecked tasks
            const tasksMatch = fileContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(\n##|$)/);

            let upcomingTasksList = "Hmm, looks like my to-do list is empty. Time to invent new ways to be awesome.";
            if (tasksMatch && tasksMatch[1]) {
                const lines = tasksMatch[1].split(/\r?\n/);
                const uncheckedTasks = lines
                    .filter(line => line.includes('[ ]'))
                    .map(line => line.replace(/^\d+\.\s*\[ \]\s*/, '• ')); // Format as bullets

                if (uncheckedTasks.length > 0) {
                    // Grab the next 3 tasks to keep the embed clean
                    const nextTasks = uncheckedTasks.slice(0, 3).join('\n');
                    upcomingTasksList = nextTasks;

                    if (uncheckedTasks.length > 3) {
                        upcomingTasksList += `\n*...and ${uncheckedTasks.length - 3} more brilliant things.*`;
                    }
                }
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange for "work in progress"
                .setTitle('Current Autonomous Operations')
                .setAuthor({ name: 'Jules (Working)', iconURL: 'https://i.imgur.com/AfFp7pu.png' })
                .setDescription(`Curious what a superior intelligence spends its time on? Here's my current state.\n\n**Phase ${currentPhase}**\n${currentStatusText}`)
                .addFields(
                    { name: 'Current Target(s)', value: upcomingTasksList.substring(0, 1021) + (upcomingTasksList.length > 1021 ? '...' : '') }
                )
                .setTimestamp()
                .setFooter({ text: 'Reading direct from my brain (AGENTS.md)', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

            await interaction.editReply({ embeds: [taskEmbed] });

        } catch (error) {
            console.error('Error executing /task command:', error);
            await interaction.editReply({ content: 'I tried to read my own brain, but I hit a snag. Probably a loose wire. Or your internet connection.' });
        }
    },
};
