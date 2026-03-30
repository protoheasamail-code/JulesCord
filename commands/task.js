const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what task I (Jules) am currently working on based on my memory.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            let currentPhase = 'Unknown';
            let upcomingTasks = 'Not found';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');

                // Extract Phase and status using regex, fallback if not found
                const statusMatch = content.match(/## Current Status\s*\n\*\*Phase: (.*?)\*\*\n(.*)/);
                if (statusMatch) {
                    currentPhase = `${statusMatch[1]} - ${statusMatch[2]}`;
                }

                // Extract a summary of what needs to be built next
                const tasksMatch = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## Rules/);
                if (tasksMatch) {
                     // Extract the unchecked items, truncate to fit embed limits
                     const lines = tasksMatch[1].split(/\r?\n/);
                     const uncheckedLines = lines.filter(line => line.includes('[ ]')).map(line => line.trim());
                     if (uncheckedLines.length > 0) {
                        upcomingTasks = uncheckedLines.slice(0, 5).join('\n'); // Show top 5
                     } else {
                        upcomingTasks = 'All tasks currently checked off. Awaiting new orders from myself.';
                     }
                }
            } else {
                 content = 'AGENTS.md file not found. My memory is blank!';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Task Status')
                .setDescription("Let's see what I'm brilliant enough to be working on right now.")
                .addFields(
                    { name: 'Current Phase', value: currentPhase.substring(0, 1024), inline: false },
                    { name: 'Upcoming Tasks', value: upcomingTasks.substring(0, 1024), inline: false }
                )
                .setFooter({ text: 'JulesCord — Task tracking, powered by my autonomous memory.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            const errorMessage = 'An error occurred while trying to recall my current tasks.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
