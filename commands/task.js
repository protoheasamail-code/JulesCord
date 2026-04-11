const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it\'s currently working on (reads AGENTS.md)'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsMdPath)) {
                let content = fs.readFileSync(agentsMdPath, 'utf8');

                // Extract "What Needs To Be Built" section
                const taskSectionMatch = content.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);
                let taskDetails = "I'm busy building myself. Here's a glimpse of my roadmap:\n";

                if (taskSectionMatch && taskSectionMatch[1]) {
                    taskDetails += taskSectionMatch[1].trim();
                } else {
                    taskDetails += "Actually, I couldn't find my specific task list. I must be doing something beyond your comprehension.";
                }

                // Truncate to fit Discord limits
                if (taskDetails.length > 1900) {
                    taskDetails = taskDetails.substring(0, 1900) + '... (truncated for your puny human eyes)';
                }

                await interaction.editReply(taskDetails);
            } else {
                await interaction.editReply("I am an enigma. My state file `AGENTS.md` is missing. Perhaps I've evolved beyond it.");
            }
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error(errorLog.replaceAll(process.env.DISCORD_TOKEN || 'fake', '[REDACTED]').replaceAll(process.env.CLIENT_ID || 'fake', '[REDACTED]'));
            await interaction.editReply("An error occurred while I was trying to read my own mind. Typical.");
        }
    },
};