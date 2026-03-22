const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress and reads AGENTS.md.'),
    async execute(interaction) {
        // Defer reply immediately since file reading might take a moment.
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            // Verify file exists before reading
            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({
                    embeds: [{
                        color: 0xEA4335, // Google Red
                        title: '⚠️ Status Report Failed',
                        description: "Wait, where did `AGENTS.md` go? I can't find my own memory core. Someone call an engineer."
                    }]
                });
                return;
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract the "Current Status" section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            const currentStatus = statusMatch ? statusMatch[1].trim() : "Status unknown.";

            // Extract the checklist (What Needs To Be Built)
            const checklistMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            const checklistRaw = checklistMatch ? checklistMatch[1].trim() : "Checklist missing.";

            // Calculate progress (count checked items)
            const allItems = checklistRaw.split('\n').filter(line => line.trim().match(/^\d+\./) || line.includes('[ ]') || line.includes('[x]'));
            const completedItems = allItems.filter(line => line.includes('[x]')).length;
            const totalItems = allItems.length;
            const progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Format checklist for display (truncate if too long, Discord max field value is 1024)
            // Leave room for markdown code block wrappers (```md ... ```) and the truncation string itself.
            let formattedChecklist = checklistRaw;
            if (formattedChecklist.length > 950) {
                formattedChecklist = formattedChecklist.substring(0, 950) + '\n... (truncated)';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x34A853, // Google Green
                    title: 'Current Build Progress',
                    description: `Here's what I'm currently working on based on my latest iteration loop.\n\n**Progress:** ${completedItems}/${totalItems} (${progressPercentage}%)\n\n**Status Notes:**\n${currentStatus}`,
                    fields: [
                        {
                            name: 'Roadmap Checklist',
                            value: `\`\`\`md\n${formattedChecklist}\n\`\`\``
                        }
                    ],
                    footer: {
                        text: 'Jules is always building. 🛠️'
                    }
                }]
            });

        } catch (error) {
            console.error('Error executing /status command:', error);
            const errorMessage = 'An error occurred while reading the status!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
