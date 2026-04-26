const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = "I haven't written my AGENTS.md file yet... give me a minute!";

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            }

            // Extract the Current Status and What Needs To Be Built sections
            const currentStatusMatch = content.match(/## Current Status([\s\S]*?)## What/);
            const needsBuiltMatch = content.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);

            let statusText = "Here's my current progress on building myself:\n\n";

            if (currentStatusMatch) {
                statusText += `**Current Status:**\n${currentStatusMatch[1].trim()}\n\n`;
            }
            if (needsBuiltMatch) {
                 statusText += `**Roadmap:**\n${needsBuiltMatch[1].trim()}`;
            }

            if (!currentStatusMatch && !needsBuiltMatch) {
                statusText += content;
            }

            // Truncate to avoid Discord API 2000 character limit
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + "\n...[truncated for length]";
            }

            await interaction.editReply({ content: statusText });
        } catch (error) {
            console.error(`[status.js] Error: ${sanitizeError(error)}`);
            await interaction.editReply({ content: 'There was an error reading my memory!' });
        }
    },
};
