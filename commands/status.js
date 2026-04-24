const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports on my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("I couldn't find my `AGENTS.md` memory file. Something is wrong with my internal state!");
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the "Current Status" and "What Needs To Be Built" sections
            let statusText = "Here is my current autonomous build status:\n\n";

            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)##/);
            if (statusMatch && statusMatch[1]) {
                statusText += "**Status:** " + statusMatch[1].trim() + "\n\n";
            }

            const listMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)##/);
            if (listMatch && listMatch[1]) {
                const listLines = listMatch[1].trim().split('\n');
                const lastCompleted = listLines.filter(l => l.includes('[x]')).slice(-3);
                const nextTasks = listLines.filter(l => l.includes('[ ]')).slice(0, 3);

                statusText += "**Recently Completed:**\n" + (lastCompleted.join('\n') || "None") + "\n\n";
                statusText += "**Upcoming Tasks:**\n" + (nextTasks.join('\n') || "None");
            }

            await interaction.editReply(statusText.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply('There was an error while checking my status. I logged it securely.');
            } else {
                await interaction.reply({ content: 'There was an error while executing this command.', ephemeral: true });
            }
        }
    },
};