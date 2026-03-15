const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({
                    embeds: [{
                        color: 0xff0000,
                        title: 'Error',
                        description: 'AGENTS.md file not found. Have I even started working yet?'
                    }]
                });
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const sectionStart = content.indexOf('## What Needs To Be Built');
            const sectionEnd = content.indexOf('## Rules');

            let checklistText = 'Could not parse checklist.';
            if (sectionStart !== -1 && sectionEnd !== -1) {
                checklistText = content.substring(sectionStart, sectionEnd).replace('## What Needs To Be Built (in order)', '').trim();
            }

            // Summarize
            const totalTasksMatch = checklistText.match(/^\d+\.\s+\[/gm);
            const totalTasks = totalTasksMatch ? totalTasksMatch.length : 0;
            const completedTasksMatch = checklistText.match(/^\d+\.\s+\[x\]/gm);
            const completedTasks = completedTasksMatch ? completedTasksMatch.length : 0;
            const pendingTasks = totalTasks - completedTasks;

            // Enforce max embed field length limit (1024)
            // Need to account for potential markdown wrappers if we add them, but plain text is mostly fine.
            let truncatedChecklist = checklistText;
            if (truncatedChecklist.length > 1000) {
                truncatedChecklist = truncatedChecklist.substring(0, 1000) + '... (truncated)';
            }

            await interaction.reply({
                embeds: [{
                    color: 0x00ff00,
                    title: 'JulesCord Build Progress',
                    description: `Here's my current status straight from memory.\nCompleted: **${completedTasks}** | Pending: **${pendingTasks}** | Total: **${totalTasks}**`,
                    fields: [
                        {
                            name: 'Checklist',
                            value: truncatedChecklist || 'No tasks found.'
                        }
                    ],
                    footer: {
                        text: 'JulesCord • Powered by Jules in a loop'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing the /status command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /status command!', ephemeral: true });
            }
        }
    },
};
