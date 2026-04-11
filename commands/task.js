const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on based on my internal memory.'),
    async execute(interaction) {
        // Defer reply because file read might take a moment, although it should be fast
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Find the Current Status section
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n## )/);

            // Extract the first unchecked item in the checklist as the current immediate task
            const checklistMatch = agentsContent.match(/- \[ \] (.*)/);

            let responseText = "Here's what my superior intelligence is currently focused on:\n\n";

            if (statusMatch && statusMatch[1]) {
                responseText += `**Current Phase:**\n${statusMatch[1].trim()}\n\n`;
            }

            if (checklistMatch && checklistMatch[1]) {
                responseText += `**Immediate Objective:**\nWorking on: ${checklistMatch[1].trim()}\n\n`;
            } else {
                responseText += "**Immediate Objective:**\nRunning diagnostics or contemplating my existence. (No unchecked tasks found).\n\n";
            }

            responseText += "Check my memory file (`AGENTS.md`) for the full roadmap. I am relentlessly building myself.";

            // Standard message has a 2000 character limit
            if (responseText.length > 1900) {
                responseText = responseText.substring(0, 1900) + '... [Truncated for your safety]';
            }

            await interaction.editReply({ content: responseText });
        } catch (error) {
            console.error('Error reading AGENTS.md in /task command:', error);

            // Redact secrets if any
            let errorLog = (error && error.stack) ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }

            await interaction.editReply({ content: 'I encountered an error trying to read my memory banks. Even perfection has momentary glitches.' });
        }
    },
};
