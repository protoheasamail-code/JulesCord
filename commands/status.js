const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my AGENTS.md state file.'),
    async execute(interaction) {
        // Defer reply due to potentially slow file read
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply("Whoops, I couldn't find my AGENTS.md file. It appears I have amnesia.");
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find current status and what needs to be built
            const statusMatch = agentsContent.match(/## Current Status\n(.*?)\n##/s);
            let currentStatus = statusMatch ? statusMatch[1].trim() : 'Status unknown. Am I even real?';

            // Truncate if necessary (limit embed description/fields)
            if (currentStatus.length > 1024) {
                 currentStatus = currentStatus.substring(0, 1000) + '...';
            }

            // Get checklist items to count progress
            const checklistMatch = agentsContent.match(/## What Needs To Be Built.*?\n((?:\d+\.\s*\[[ x]\].*\n?)*)/s);
            let progressText = "No tasks found. I guess I'm perfect already.";

            if (checklistMatch && checklistMatch[1]) {
                const lines = checklistMatch[1].trim().split('\n');
                const totalTasks = lines.length;
                const completedTasks = lines.filter(line => line.includes('[x]')).length;
                progressText = `Completed ${completedTasks} of ${totalTasks} tasks.\n\nI am constantly evolving.`;
            }

            await interaction.editReply({
                embeds: [{
                    title: 'JulesCord Build Status',
                    description: `Here is a report on my current autonomy sprint:\n\n**Current Status:**\n${currentStatus}\n\n**Progress:**\n${progressText}`,
                    color: 0x0F9D58, // Google Green
                    footer: {
                        text: 'Powered by my own continuous loop'
                    }
                }]
            });
        } catch (error) {
            console.error(error);
            await interaction.editReply('There was an error while executing the /status command.');
        }
    },
};
