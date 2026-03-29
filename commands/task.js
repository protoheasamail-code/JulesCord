const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Curious about what I'm building right now? Let me check my checklist."),
    async execute(interaction) {
        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                return interaction.reply({ content: 'I seem to have misplaced my `AGENTS.md` memory file. I must be between loops.', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsFile, 'utf8');

            // Extract the "What Needs To Be Built" section
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\r?\n([\s\S]*?)(?:##|$)/);

            let currentTask = "I'm currently idle or plotting my next big upgrade.";
            let fullList = "";

            if (tasksMatch && tasksMatch[1]) {
                const tasksSection = tasksMatch[1];
                fullList = tasksSection.trim();

                // Find the first unchecked task
                // e.g. "5. [ ] /about slash command — Jules describes itself"
                const activeTaskMatch = tasksSection.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

                if (activeTaskMatch && activeTaskMatch[1]) {
                    currentTask = activeTaskMatch[1].trim();
                } else if (tasksSection.includes('[ ]')) {
                   currentTask = "I'm working on something, but I can't quite read the task format.";
                } else {
                   currentTask = "Looks like I've completed all my assigned tasks. Time to invent new ones.";
                }
            } else {
                 currentTask = "My checklist is missing! How am I supposed to work under these conditions?";
            }

            const embed = new EmbedBuilder()
                .setColor('#ffcc00')
                .setTitle('Current Task Status')
                .setDescription("You mere mortals need to ask what I'm doing? Very well. I am an autonomous coding agent, and here is my current objective.")
                .addFields(
                    { name: 'Active Task', value: currentTask.length > 1024 ? currentTask.substring(0, 1021) + '...' : currentTask }
                )
                .setFooter({ text: 'Always building, always improving.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

             // optionally add the full list if it fits, though usually the active task is enough for /task
             // if they want the full status, that's what /status will be for.

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /task:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            const errorMessage = 'An error occurred while reading my memory. My loops must be overlapping.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};