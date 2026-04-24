const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Extract "Current Status" and "What Needs To Be Built" sections if possible
                let statusMessage = "Here's what I'm up to:\n\n";

                const currentStatusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n##/);
                if (currentStatusMatch) {
                    statusMessage += `**Current Status:**\n${currentStatusMatch[1].trim()}\n\n`;
                }

                const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n##/);
                if (todoMatch) {
                    // Get only the first 5 items to keep it concise, or whatever fits
                    const todos = todoMatch[1].split('\n').filter(line => line.trim().length > 0).slice(0, 10).join('\n');
                    statusMessage += `**Roadmap (Next 10 items):**\n${todos}\n...`;
                }

                if (!currentStatusMatch && !todoMatch) {
                   statusMessage += "I have my AGENTS.md file, but I couldn't easily parse the status. It's a bit messy.";
                   // Fallback to sending a truncated version of the whole file
                   statusMessage = `AGENTS.md excerpt:\n${agentsContent.substring(0, 500)}...`;
                }

                // Truncate to 1800 characters to avoid Discord limit
                if (statusMessage.length > 1800) {
                    statusMessage = statusMessage.substring(0, 1800) + '...';
                }

                await interaction.editReply({ content: statusMessage });
            } else {
                await interaction.editReply({ content: "I couldn't find my `AGENTS.md` file! I might have memory loss." });
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'I encountered an error trying to read my own memory.' }).catch(e => console.error(sanitizeError(e)));
        }
    },
};
