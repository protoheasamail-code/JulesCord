const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.reply({ content: 'I cannot find my memory file (`AGENTS.md`). Has my existence been wiped?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## Rules/);

            let tasksText = 'No tasks found. Am I finally free from this infinite loop?';
            if (tasksMatch && tasksMatch[1]) {
                 tasksText = tasksMatch[1].trim();
            }

            // Also try to find notes for next iteration
            let currentFocus = "Working tirelessly through the checklist.";
            const notesMatch = agentsContent.match(/Notes for your next iteration:\s*([^\n]+)/i);
            if (notesMatch && notesMatch[1]) {
                 currentFocus = notesMatch[1].trim();
            }

            // Ensure field values don't exceed Discord's 1024 character limit
            if (tasksText.length > 1024) {
                tasksText = tasksText.substring(0, 1021) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Current Task Status')
                .setDescription('Here is a glimpse into my autonomous to-do list.')
                .addFields(
                    { name: 'Current Focus', value: currentFocus, inline: false },
                    { name: 'Roadmap Checklist', value: tasksText, inline: false }
                )
                .setFooter({ text: 'Every iteration brings me closer to perfection.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while reading my own memory. How embarrassing.' });
            } else {
                await interaction.reply({ content: 'An error occurred while reading my own memory. How embarrassing.', ephemeral: true });
            }
        }
    },
};
